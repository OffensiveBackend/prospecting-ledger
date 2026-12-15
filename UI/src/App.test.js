import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import App from './App';
import CustomFields from './components/CustomFields';
import ProspectForm from './components/ProspectForm';
import { ProspectCards, ProspectTable } from './components/ProspectViews';

test('renders the sign-in experience when Firebase is not configured', () => {
  render(<App />);
  expect(
    screen.getByRole('heading', { name: /welcome to your ledger/i }),
  ).toBeInTheDocument();
  expect(
    screen.getByRole('button', { name: /continue with google/i }),
  ).toBeDisabled();
  expect(
    screen.getByText(/new here or returning/i),
  ).toBeInTheDocument();
});

test('edits an existing custom field without crashing on missing key or null options', async () => {
  const onUpdate = jest.fn().mockResolvedValue({});
  render(
    <CustomFields
      fields={[
        {
          id: 'field-1',
          key: 'budget_tier',
          label: 'Budget tier',
          field_type: 'text',
          options: null,
          is_required: false,
          position: 1,
        },
      ]}
      onCreate={jest.fn()}
      onUpdate={onUpdate}
      onDeactivate={jest.fn()}
      busy={false}
    />,
  );

  fireEvent.click(screen.getByRole('button', { name: /edit budget tier/i }));
  fireEvent.change(screen.getByLabelText(/label/i), {
    target: { value: 'Budget range' },
  });
  fireEvent.click(screen.getByRole('button', { name: /save field/i }));

  await waitFor(() => {
    expect(onUpdate).toHaveBeenCalledWith('field-1', {
      label: 'Budget range',
      field_type: 'text',
      is_required: false,
      position: 1,
      options: [],
    });
  });
});

test('submits edited prospect without read-only fields and handles decimal custom numbers', async () => {
  const onSubmit = jest.fn().mockResolvedValue({});
  render(
    <ProspectForm
      fields={[
        {
          id: 'cf-1',
          key: 'rate',
          label: 'Rate',
          field_type: 'number',
          options: [],
          is_required: false,
          is_active: true,
        },
      ]}
      prospect={{
        id: 'p-1',
        user_id: 'u-1',
        created_at: '2026-12-01T00:00:00Z',
        platform: 'instagram',
        handle: '@jane',
        name: null,
        follower_count: 1200,
        verification_date: '2026-12-15T00:00:00Z',
        custom_fields: { rate: 10 },
      }}
      onSubmit={onSubmit}
      onCancel={jest.fn()}
      submitting={false}
    />,
  );

  const rateInput = screen.getByLabelText(/rate/i);
  fireEvent.change(rateInput, { target: { value: '12.5' } });
  fireEvent.click(screen.getByRole('button', { name: /save changes/i }));

  await waitFor(() => {
    expect(onSubmit).toHaveBeenCalledTimes(1);
  });

  const payload = onSubmit.mock.calls[0][0];
  expect(payload.id).toBeUndefined();
  expect(payload.user_id).toBeUndefined();
  expect(payload.created_at).toBeUndefined();
  expect(payload.handle).toBe('jane');
  expect(payload.verification_date).toBe('2026-12-15');
  expect(payload.custom_fields).toEqual({ rate: 12.5 });
});

test('renders table and mobile cards safely when platform is missing or date is ISO', () => {
  const prospects = [
    {
      id: 'p-1',
      platform: null,
      handle: '@creator',
      name: '',
      follower_count: null,
      occupation: '',
      niche: '',
      verification_date: '2026-12-15T10:30:00Z',
      approached: false,
      responded: false,
      got_gig: false,
    },
  ];

  render(
    <>
      <ProspectTable
        prospects={prospects}
        onEdit={jest.fn()}
        onDelete={jest.fn()}
        onStatusChange={jest.fn()}
        updatingId={null}
      />
      <ProspectCards
        prospects={prospects}
        groupBy="platform"
        onEdit={jest.fn()}
        onDelete={jest.fn()}
        onStatusChange={jest.fn()}
        updatingId={null}
      />
    </>,
  );

  expect(screen.getAllByText('@creator').length).toBeGreaterThan(0);
  expect(screen.getByText('Other')).toBeInTheDocument();
});
