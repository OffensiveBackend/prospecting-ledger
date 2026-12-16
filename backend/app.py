import csv
import io                                       # Allow u to use in-memory data as real files on disc.
import json                                     # Translate btwn python objects and JSON-formatted text
import math
import os                                       # Act as bridge btwn my server code and the underlying server OS, cross-platform compatibility.
import re                                       # String/text manipulation on inputs b4 they reach server code
from dotenv import load_dotenv                  # load local environment variables from backend/.env

"""
    // managing async resources, dates, strict data typing, and unique IDs in backend development
"""
from contextlib import asynccontextmanager      # managing setup and teardown lifecycles safely without leaking resources: open Db connectio server starts, close DB connection server stops.
from datetime import date, datetime             # recording database audit fields
from typing import Any, Literal                 # runtime validation of data type
from uuid import UUID, uuid4                    # create secure primary keys (no user ID guessing) and validate incoming ID parameters in API routes.

# production-grade REST API + PostgreSQL + Google_OAuth
from fastapi import (
    FastAPI,        # initialise server and define API routes
    Depends,         # pass database sessions / verified user objects into route handlers automatically.
    HTTPException,  # return standard HTTP error responses ,e.g, 404-Not_Found
    status,
    Query,       # extract and validate URL query parameters,e.g: ?limit=10&search=abc   
    Response        # Allows direct manipulation of the outgoing HTTP response (such as setting custom headers, cookies, or empty 204 responses).
)

"""
    Verifies user identities via "Sign in with Google"
"""
from fastapi.middleware.cors import CORSMiddleware                      # allow frontend hosted on a different domain or port to make requests to this API.
from google.auth.exceptions import GoogleAuthError                      # catches invalid, expired or forged Google tokens
from google.auth.transport.requests import Request as GoogleRequest
from google.oauth2 import id_token as google_id_token

# design the data model
from pydantic import (
    BaseModel,          # declare typed fields, validate incoming data and serialize data back to dicts/JSON
    ConfigDict,         # config object to control model behaviour
    Field,              # attach constraits, defaults, aliases and metadata to individual metadata fields
    field_validator,    # allow for custom validation/normalisation logic on mutiple specific fields
    model_validator,    # validation mechanism that operates on the whole payload/data_model instance at once
)

# design database schemas and write queries without writing raw SQL strings.
from sqlalchemy import (
    # column data types.
    BigInteger,         # store massive whole intergers.
    Integer,
    Boolean,
    String,             # store character strings of finite length e.g. String(255) emails, username
    Text,               # store character strings of infinite length e.g. blog_posts, describetion
    Date,               # store calender dates (YYYY-MM-DD)
    DateTime,           # store full timestamps (YYYY-MM-DD HH:MM:SS)

    # Schemas constraints and performance
    Index,              # for database column indexing to fasten lookups, trade-off: slightly slower writes.
    UniqueConstraint,   # prevent duplicate entries across multiple columns e.g. two users can't register with the same email or username.

    # Connection and Query Building.
    create_engine,      # createt connection pool and dialect interface to my database.
    func,               # get access to built-in SQL database functions
    or_,                # allow me to combine multiple filter conditions using SQL.
    select,             # a modernised way to construct SELECT queries.
    text,               # allows safe embed of too complex raw SQL snippets, too complex for standard ORM methods.
)

# Define PostgreSQL database tables, manage database sessions and handle constraint errors.
""""
    JSONB => maps column to PostreSQL's binary JSON type for faster querying gand indexing. Stores data in a decomposed binary format.
    UUID as PosrgreSQLUUID => maps a column to a data type. Aliased to avoid naming collisions.
"""
from sqlalchemy.dialects.postgresql import JSONB, UUID as PostgreSQLUUID
from sqlalchemy.exc import IntegrityError                                                   # raises an exception when a database operation violates a relational constraint.
"""
    DeclarativeBase     => registers my python classes as database tables.
    Mapped              => tell my IDE/type-checker & ORM what Python type a column holds.
    mapped_column       => configures actual database-level column details 
    Session             => rep.s active transactions talking to the database e.g. run query, stage updates, commit rollbacks
    sessionmaker        => instantiate new, isolated Session for each incoming API requests. 
"""
from sqlalchemy.orm import DeclarativeBase, Mapped, Session, mapped_column, sessionmaker    # 

load_dotenv()

"""
    Fail-Fast Environment Validation, stop server bootup during a broken state.
"""
DATABASE_URL = os.getenv("DATABASE_URL")
FIREBASE_PROJECT_ID = os.getenv("FIREBASE_PROJECT_ID")

if not DATABASE_URL:
    raise RuntimeError("Set the DATABASE_URL environment variable.")

if not FIREBASE_PROJECT_ID:
    raise RuntimeError("Set the FIREBASE_PROJECT_ID environment variable.")

"""
    Database connection string Normalisation for cloud compatability.
"""
if DATABASE_URL.startswith("postgres://"):
    DATABASE_URL = DATABASE_URL.replace(
        "postgres://", "postgresql+psycopg://", 1
    )
elif DATABASE_URL.startswith("postgresql://"):
    DATABASE_URL = DATABASE_URL.replace(
        "postgresql://", "postgresql+psycopg://", 1
    )

"""
   Enforced SSL Encryption on all connectons to cloud database. 
"""
if "sslmode=" not in DATABASE_URL:
    separator = "&" if "?" in DATABASE_URL else "?"
    DATABASE_URL = f"{DATABASE_URL}{separator}sslmode=require"

"""
    Engine, Session Factory & Auth Client Initialization.
"""
# creates the database connection pool.
engine = create_engine(DATABASE_URL, pool_pre_ping=True)
# creates a factory that will generate isolated database sessions per sessions per request.
SessionLocal = sessionmaker(bind=engine, autoflush=False, expire_on_commit=False)
# initiates a reusable HTTP transport object to fetch Google's public keys when verifying Firebase JWTs.
google_request = GoogleRequest()

ALLOWED_ORIGINS = [
    origin.strip()
    for origin in os.getenv(
        "FRONTEND_ORIGINS", "http://localhost:3000"
        # "https://prospecting-ledger.vercel.app/"
    ).split(",")
    if origin.strip()
]

PLATFORM_PATTERN = re.compile(r"^[a-z0-9][a-z0-9_-]{0,39}$")
CUSTOM_KEY_PATTERN = re.compile(r"^[a-z][a-z0-9_]{0,49}$")

WebsiteStatus = Literal[
    "no_domain",
    "link_in_bio_only",
    "professional_website",
    "needs_improvement",
    "not_checked",
]

CustomFieldType = Literal["text", "number", "boolean", "date", "select"]


def normalize_platform(value: str) -> str:
    platform = value.strip().casefold()
    if not PLATFORM_PATTERN.fullmatch(platform):
        raise ValueError(
            "Platform must be a short identifier, such as instagram or tiktok."
        )
    return platform


def clean_handle(value: str) -> str:
    handle = value.strip().lstrip("@").strip()
    if not handle or any(character.isspace() for character in handle):
        raise ValueError("Handle must be present and cannot contain spaces.")
    if len(handle) > 150:
        raise ValueError("Handle must be 150 characters or fewer.")
    return handle


def normalized_handle(value: str) -> str:
    return clean_handle(value).casefold()


def validate_select_options(field_type: str, options: list[str]) -> None:
    cleaned_options = [option.strip() for option in options]

    if field_type == "select":
        if not cleaned_options:
            raise ValueError("Select fields must have at least one option.")
        if any(not option for option in cleaned_options):
            raise ValueError("Select options cannot be blank.")
        if len(set(cleaned_options)) != len(cleaned_options):
            raise ValueError("Select options must be unique.")
    elif cleaned_options:
        raise ValueError("Only select fields may have options.")


class Base(DeclarativeBase):
    pass


class Prospect(Base):
    __tablename__ = "prospects"
    __table_args__ = (
        UniqueConstraint(
            "user_id",
            "platform",
            "normalized_handle",
            name="uq_prospect_user_platform_handle",
        ),
        Index("ix_prospects_user_created", "user_id", "created_at"),
    )

    id: Mapped[UUID] = mapped_column(
        PostgreSQLUUID(as_uuid=True), primary_key=True, default=uuid4
    )
    user_id: Mapped[str] = mapped_column(String(128), nullable=False)
    platform: Mapped[str] = mapped_column(String(40), nullable=False)
    handle: Mapped[str] = mapped_column(String(150), nullable=False)
    normalized_handle: Mapped[str] = mapped_column(String(150), nullable=False)

    name: Mapped[str | None] = mapped_column(String(200))
    follower_count: Mapped[int | None] = mapped_column(BigInteger)
    occupation: Mapped[str | None] = mapped_column(String(120))
    niche: Mapped[str | None] = mapped_column(String(120))
    kenya_evidence: Mapped[str | None] = mapped_column(Text)
    commercial_evidence: Mapped[str | None] = mapped_column(Text)
    website_status: Mapped[str | None] = mapped_column(String(40))
    recent_activity: Mapped[str | None] = mapped_column(Text)
    verification_date: Mapped[date | None] = mapped_column(Date)

    approached: Mapped[bool] = mapped_column(Boolean, nullable=False, default=False)
    responded: Mapped[bool] = mapped_column(Boolean, nullable=False, default=False)
    got_gig: Mapped[bool] = mapped_column(Boolean, nullable=False, default=False)

    custom_fields: Mapped[dict[str, Any]] = mapped_column(
        JSONB, nullable=False, default=dict
    )
    created_at: Mapped[datetime] = mapped_column(
        DateTime(timezone=True), nullable=False, server_default=func.now()
    )
    updated_at: Mapped[datetime] = mapped_column(
        DateTime(timezone=True),
        nullable=False,
        server_default=func.now(),
        onupdate=func.now(),
    )


class CustomFieldDefinition(Base):
    __tablename__ = "custom_field_definitions"
    __table_args__ = (
        UniqueConstraint("user_id", "key", name="uq_custom_field_user_key"),
    )

    id: Mapped[UUID] = mapped_column(
        PostgreSQLUUID(as_uuid=True), primary_key=True, default=uuid4
    )
    user_id: Mapped[str] = mapped_column(String(128), nullable=False)
    key: Mapped[str] = mapped_column(String(50), nullable=False)
    label: Mapped[str] = mapped_column(String(100), nullable=False)
    field_type: Mapped[str] = mapped_column(String(20), nullable=False)
    options: Mapped[list[str]] = mapped_column(
        JSONB, nullable=False, default=list
    )
    is_required: Mapped[bool] = mapped_column(
        Boolean, nullable=False, default=False
    )
    is_active: Mapped[bool] = mapped_column(
        Boolean, nullable=False, default=True
    )
    position: Mapped[int] = mapped_column(
        Integer, nullable=False, default=0
    )


class APIModel(BaseModel):
    model_config = ConfigDict(extra="forbid")


class ProspectCreate(APIModel):
    platform: str = Field(min_length=1, max_length=40)
    handle: str = Field(min_length=1, max_length=150)

    name: str | None = Field(default=None, max_length=200)
    follower_count: int | None = Field(default=None, ge=0)
    occupation: str | None = Field(default=None, max_length=120)
    niche: str | None = Field(default=None, max_length=120)
    kenya_evidence: str | None = None
    commercial_evidence: str | None = None
    website_status: WebsiteStatus | None = None
    recent_activity: str | None = None
    verification_date: date | None = None

    approached: bool = False
    responded: bool = False
    got_gig: bool = False
    custom_fields: dict[str, Any] = Field(default_factory=dict)

    @field_validator("platform")
    @classmethod
    def validate_platform(cls, value: str) -> str:
        return normalize_platform(value)

    @field_validator("handle")
    @classmethod
    def validate_handle(cls, value: str) -> str:
        return clean_handle(value)


class ProspectPatch(APIModel):
    platform: str | None = Field(default=None, min_length=1, max_length=40)
    handle: str | None = Field(default=None, min_length=1, max_length=150)

    name: str | None = Field(default=None, max_length=200)
    follower_count: int | None = Field(default=None, ge=0)
    occupation: str | None = Field(default=None, max_length=120)
    niche: str | None = Field(default=None, max_length=120)
    kenya_evidence: str | None = None
    commercial_evidence: str | None = None
    website_status: WebsiteStatus | None = None
    recent_activity: str | None = None
    verification_date: date | None = None

    approached: bool | None = None
    responded: bool | None = None
    got_gig: bool | None = None
    custom_fields: dict[str, Any] | None = None

    @field_validator("platform")
    @classmethod
    def validate_platform(cls, value: str | None) -> str | None:
        return normalize_platform(value) if value is not None else None

    @field_validator("handle")
    @classmethod
    def validate_handle(cls, value: str | None) -> str | None:
        return clean_handle(value) if value is not None else None


class ProspectOut(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: UUID
    platform: str
    handle: str
    name: str | None
    follower_count: int | None
    occupation: str | None
    niche: str | None
    kenya_evidence: str | None
    commercial_evidence: str | None
    website_status: str | None
    recent_activity: str | None
    verification_date: date | None
    approached: bool
    responded: bool
    got_gig: bool
    custom_fields: dict[str, Any]
    created_at: datetime
    updated_at: datetime


class ProspectPage(BaseModel):
    items: list[ProspectOut]
    total: int
    limit: int
    offset: int


class CustomFieldCreate(APIModel):
    key: str = Field(min_length=1, max_length=50)
    label: str = Field(min_length=1, max_length=100)
    field_type: CustomFieldType
    options: list[str] = Field(default_factory=list)
    is_required: bool = False
    position: int = 0

    @field_validator("key")
    @classmethod
    def validate_key(cls, value: str) -> str:
        key = value.strip()
        if not CUSTOM_KEY_PATTERN.fullmatch(key):
            raise ValueError(
                "Field key must use lowercase letters, numbers, and underscores."
            )
        return key

    @field_validator("label")
    @classmethod
    def validate_label(cls, value: str) -> str:
        label = value.strip()
        if not label:
            raise ValueError("Field label cannot be blank.")
        return label

    @model_validator(mode="after")
    def validate_options(self):
        validate_select_options(self.field_type, self.options)
        return self


class CustomFieldPatch(APIModel):
    label: str | None = Field(default=None, min_length=1, max_length=100)
    field_type: CustomFieldType | None = None
    options: list[str] | None = None
    is_required: bool | None = None
    is_active: bool | None = None
    position: int | None = None


class CustomFieldOut(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: UUID
    key: str
    label: str
    field_type: str
    options: list[str]
    is_required: bool
    is_active: bool
    position: int


def get_db():
    with SessionLocal() as db:
        yield db

# HTTPBearer is used below to require a Firebase ID token on protected routes.
from fastapi.security import HTTPAuthorizationCredentials, HTTPBearer

bearer_scheme = HTTPBearer(auto_error=False)


def get_user_id(
    credentials: HTTPAuthorizationCredentials | None = Depends(bearer_scheme),
) -> str:
    if credentials is None or credentials.scheme.lower() != "bearer":
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Sign in is required.",
            headers={"WWW-Authenticate": "Bearer"},
        )

    try:
        claims = google_id_token.verify_firebase_token(
            credentials.credentials,
            google_request,
            audience=FIREBASE_PROJECT_ID,
        )
    except ValueError as exc:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="The sign-in token is invalid or expired.",
            headers={"WWW-Authenticate": "Bearer"},
        ) from exc
    except GoogleAuthError as exc:
        raise HTTPException(
            status_code=status.HTTP_503_SERVICE_UNAVAILABLE,
            detail="Unable to verify sign-in right now.",
        ) from exc

    user_id = claims.get("sub")
    if not isinstance(user_id, str) or not user_id:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="The sign-in token has no user identifier.",
            headers={"WWW-Authenticate": "Bearer"},
        )

    return user_id


def validate_custom_values(
    db: Session,
    user_id: str,
    values: dict[str, Any],
    require_required_fields: bool,
) -> None:
    definitions = db.scalars(
        select(CustomFieldDefinition).where(
            CustomFieldDefinition.user_id == user_id,
        )
    ).all()
    definitions_by_key = {definition.key: definition for definition in definitions}

    unknown_keys = set(values) - set(definitions_by_key)
    if unknown_keys:
        raise HTTPException(
            status_code=status.HTTP_422_UNPROCESSABLE_ENTITY,
            detail=f"Unknown custom field key(s): {', '.join(sorted(unknown_keys))}",
        )

    for definition in definitions:
        present = definition.key in values
        value = values.get(definition.key)

        if (
            definition.is_active
            and require_required_fields
            and definition.is_required
        ):
            if not present or value is None or value == "":
                raise HTTPException(
                    status_code=status.HTTP_422_UNPROCESSABLE_ENTITY,
                    detail=f"Custom field '{definition.label}' is required.",
                )

        if not definition.is_active or not present or value is None:
            continue

        valid = True

        if definition.field_type == "text":
            valid = isinstance(value, str)
        elif definition.field_type == "number":
            valid = (
                isinstance(value, (int, float))
                and not isinstance(value, bool)
                and math.isfinite(value)
            )
        elif definition.field_type == "boolean":
            valid = isinstance(value, bool)
        elif definition.field_type == "date":
            if isinstance(value, str):
                try:
                    date.fromisoformat(value)
                except ValueError:
                    valid = False
            else:
                valid = False
        elif definition.field_type == "select":
            valid = value in definition.options

        if not valid:
            raise HTTPException(
                status_code=status.HTTP_422_UNPROCESSABLE_ENTITY,
                detail=f"Invalid value for custom field '{definition.label}'.",
            )


def owned_prospect(db: Session, user_id: str, prospect_id: UUID) -> Prospect:
    prospect = db.scalar(
        select(Prospect).where(
            Prospect.id == prospect_id,
            Prospect.user_id == user_id,
        )
    )
    if prospect is None:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Prospect not found.",
        )
    return prospect


def owned_custom_field(
    db: Session, user_id: str, field_id: UUID
) -> CustomFieldDefinition:
    definition = db.scalar(
        select(CustomFieldDefinition).where(
            CustomFieldDefinition.id == field_id,
            CustomFieldDefinition.user_id == user_id,
        )
    )
    if definition is None:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Custom field not found.",
        )
    return definition


def apply_prospect_filters(
    statement,
    *,
    platform: str | None,
    occupation: str | None,
    niche: str | None,
    website_status: str | None,
    approached: bool | None,
    responded: bool | None,
    got_gig: bool | None,
    search: str | None,
):
    if platform:
        try:
            platform = normalize_platform(platform)
        except ValueError as exc:
            raise HTTPException(
                status_code=status.HTTP_422_UNPROCESSABLE_ENTITY,
                detail=str(exc),
            ) from exc
        statement = statement.where(Prospect.platform == platform)

    if occupation:
        statement = statement.where(
            func.lower(Prospect.occupation) == occupation.strip().casefold()
        )

    if niche:
        statement = statement.where(
            func.lower(Prospect.niche) == niche.strip().casefold()
        )

    if website_status:
        statement = statement.where(Prospect.website_status == website_status)

    if approached is not None:
        statement = statement.where(Prospect.approached.is_(approached))

    if responded is not None:
        statement = statement.where(Prospect.responded.is_(responded))

    if got_gig is not None:
        statement = statement.where(Prospect.got_gig.is_(got_gig))

    if search:
        pattern = f"%{search.strip()}%"
        statement = statement.where(
            or_(
                Prospect.handle.ilike(pattern),
                Prospect.name.ilike(pattern),
                Prospect.occupation.ilike(pattern),
                Prospect.niche.ilike(pattern),
                Prospect.kenya_evidence.ilike(pattern),
                Prospect.commercial_evidence.ilike(pattern),
            )
        )

    return statement


@asynccontextmanager
async def lifespan(_: FastAPI):
    Base.metadata.create_all(bind=engine)
    yield


app = FastAPI(
    title="Freelance Prospect Ledger API",
    version="1.0.0",
    lifespan=lifespan,
)

# Handle vercel domain name variants
app.add_middleware(
    CORSMiddleware,
    allow_origins=ALLOWED_ORIGINS,
    allow_origin_regex=r"^https://prospecting-ledger-.*\.vercel\.app$",
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# app.add_middleware(
#     CORSMiddleware,
#     allow_origins=ALLOWED_ORIGINS,
#     allow_credentials=False,
#     allow_methods=["GET", "POST", "PATCH", "DELETE"],
#     allow_headers=["Authorization", "Content-Type"],
# )


@app.get("/health")
def health(db: Session = Depends(get_db)):
    db.execute(text("SELECT 1"))
    return {"status": "ok"}


@app.get("/prospects", response_model=ProspectPage)
def list_prospects(
    platform: str | None = Query(default=None, max_length=40),
    occupation: str | None = Query(default=None, max_length=120),
    niche: str | None = Query(default=None, max_length=120),
    website_status: WebsiteStatus | None = None,
    approached: bool | None = None,
    responded: bool | None = None,
    got_gig: bool | None = None,
    search: str | None = Query(default=None, max_length=100),
    limit: int = Query(default=50, ge=1, le=200),
    offset: int = Query(default=0, ge=0),
    user_id: str = Depends(get_user_id),
    db: Session = Depends(get_db),
):
    statement = select(Prospect).where(Prospect.user_id == user_id)
    statement = apply_prospect_filters(
        statement,
        platform=platform,
        occupation=occupation,
        niche=niche,
        website_status=website_status,
        approached=approached,
        responded=responded,
        got_gig=got_gig,
        search=search,
    )

    total_statement = select(func.count()).select_from(
        statement.order_by(None).subquery()
    )
    total = db.scalar(total_statement) or 0

    items = db.scalars(
        statement.order_by(Prospect.created_at.desc())
        .offset(offset)
        .limit(limit)
    ).all()

    return ProspectPage(
        items=items,
        total=total,
        limit=limit,
        offset=offset,
    )


@app.post(
    "/prospects",
    response_model=ProspectOut,
    status_code=status.HTTP_201_CREATED,
)
def create_prospect(
    payload: ProspectCreate,
    user_id: str = Depends(get_user_id),
    db: Session = Depends(get_db),
):
    data = payload.model_dump()
    validate_custom_values(
        db,
        user_id,
        data["custom_fields"],
        require_required_fields=True,
    )

    prospect = Prospect(
        **data,
        user_id=user_id,
        normalized_handle=normalized_handle(data["handle"]),
    )
    db.add(prospect)

    try:
        db.commit()
    except IntegrityError as exc:
        db.rollback()
        raise HTTPException(
            status_code=status.HTTP_409_CONFLICT,
            detail="You already have this handle recorded for that platform.",
        ) from exc

    db.refresh(prospect)
    return prospect


@app.patch("/prospects/{prospect_id}", response_model=ProspectOut)
def update_prospect(
    prospect_id: UUID,
    payload: ProspectPatch,
    user_id: str = Depends(get_user_id),
    db: Session = Depends(get_db),
):
    prospect = owned_prospect(db, user_id, prospect_id)
    changes = payload.model_dump(exclude_unset=True)

    if "platform" in changes and changes["platform"] is None:
        raise HTTPException(status_code=422, detail="Platform cannot be null.")

    if "handle" in changes and changes["handle"] is None:
        raise HTTPException(status_code=422, detail="Handle cannot be null.")

    if "custom_fields" in changes:
        if changes["custom_fields"] is None:
            raise HTTPException(
                status_code=422,
                detail="custom_fields must be an object.",
            )
        validate_custom_values(
            db,
            user_id,
            changes["custom_fields"],
            require_required_fields=True,
        )

    new_platform = changes.get("platform", prospect.platform)
    new_handle = changes.get("handle", prospect.handle)

    if "platform" in changes:
        prospect.platform = new_platform
    if "handle" in changes:
        prospect.handle = new_handle

    if "platform" in changes or "handle" in changes:
        prospect.normalized_handle = normalized_handle(new_handle)

    for key, value in changes.items():
        if key not in {"platform", "handle"}:
            setattr(prospect, key, value)

    try:
        db.commit()
    except IntegrityError as exc:
        db.rollback()
        raise HTTPException(
            status_code=status.HTTP_409_CONFLICT,
            detail="You already have this handle recorded for that platform.",
        ) from exc

    db.refresh(prospect)
    return prospect


@app.delete("/prospects/{prospect_id}", status_code=status.HTTP_204_NO_CONTENT)
def delete_prospect(
    prospect_id: UUID,
    user_id: str = Depends(get_user_id),
    db: Session = Depends(get_db),
):
    prospect = owned_prospect(db, user_id, prospect_id)
    db.delete(prospect)
    db.commit()
    return Response(status_code=status.HTTP_204_NO_CONTENT)


@app.get("/prospects/export.csv")
def export_prospects_csv(
    user_id: str = Depends(get_user_id),
    db: Session = Depends(get_db),
):
    prospects = db.scalars(
        select(Prospect)
        .where(Prospect.user_id == user_id)
        .order_by(Prospect.created_at.desc())
    ).all()

    output = io.StringIO()
    writer = csv.writer(output)
    headers = [
        "platform",
        "handle",
        "name",
        "follower_count",
        "occupation",
        "niche",
        "kenya_evidence",
        "commercial_evidence",
        "website_status",
        "recent_activity",
        "verification_date",
        "approached",
        "responded",
        "got_gig",
        "custom_fields",
        "created_at",
    ]
    writer.writerow(headers)

    for prospect in prospects:
        values = [
            prospect.platform,
            prospect.handle,
            prospect.name,
            prospect.follower_count,
            prospect.occupation,
            prospect.niche,
            prospect.kenya_evidence,
            prospect.commercial_evidence,
            prospect.website_status,
            prospect.recent_activity,
            prospect.verification_date,
            prospect.approached,
            prospect.responded,
            prospect.got_gig,
            json.dumps(prospect.custom_fields, ensure_ascii=False),
            prospect.created_at,
        ]
        writer.writerow([safe_csv_cell(value) for value in values])

    return Response(
        content=output.getvalue(),
        media_type="text/csv",
        headers={
            "Content-Disposition": 'attachment; filename="prospects.csv"'
        },
    )


def safe_csv_cell(value: Any) -> str:
    cell = "" if value is None else str(value)
    if cell.lstrip().startswith(("=", "+", "-", "@")):
        return "'" + cell
    return cell


@app.get("/fields", response_model=list[CustomFieldOut])
def list_custom_fields(
    include_inactive: bool = False,
    user_id: str = Depends(get_user_id),
    db: Session = Depends(get_db),
):
    statement = select(CustomFieldDefinition).where(
        CustomFieldDefinition.user_id == user_id
    )
    if not include_inactive:
        statement = statement.where(CustomFieldDefinition.is_active.is_(True))

    return db.scalars(
        statement.order_by(
            CustomFieldDefinition.position,
            CustomFieldDefinition.label,
        )
    ).all()


@app.post(
    "/fields",
    response_model=CustomFieldOut,
    status_code=status.HTTP_201_CREATED,
)
def create_custom_field(
    payload: CustomFieldCreate,
    user_id: str = Depends(get_user_id),
    db: Session = Depends(get_db),
):
    definition = CustomFieldDefinition(
        **payload.model_dump(),
        user_id=user_id,
    )
    db.add(definition)

    try:
        db.commit()
    except IntegrityError as exc:
        db.rollback()
        raise HTTPException(
            status_code=status.HTTP_409_CONFLICT,
            detail="A custom field with that key already exists.",
        ) from exc

    db.refresh(definition)
    return definition


@app.patch("/fields/{field_id}", response_model=CustomFieldOut)
def update_custom_field(
    field_id: UUID,
    payload: CustomFieldPatch,
    user_id: str = Depends(get_user_id),
    db: Session = Depends(get_db),
):
    definition = owned_custom_field(db, user_id, field_id)
    changes = payload.model_dump(exclude_unset=True)

    for key, value in changes.items():
        setattr(definition, key, value)

    try:
        validate_select_options(definition.field_type, definition.options)
    except ValueError as exc:
        raise HTTPException(status_code=422, detail=str(exc)) from exc

    db.commit()
    db.refresh(definition)
    return definition


@app.delete("/fields/{field_id}", status_code=status.HTTP_204_NO_CONTENT)
def deactivate_custom_field(
    field_id: UUID,
    user_id: str = Depends(get_user_id),
    db: Session = Depends(get_db),
):
    definition = owned_custom_field(db, user_id, field_id)
    definition.is_active = False
    db.commit()
    return Response(status_code=status.HTTP_204_NO_CONTENT)