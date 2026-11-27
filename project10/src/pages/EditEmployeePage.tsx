import { useParams } from 'react-router-dom';
import EditEmployeeForm from '@/components/forms/EditEmployeeForm';

export default function EditEmployeePage() {
  const { id } = useParams<{ id: string }>();
  const employeeId = Number(id);

  if (Number.isNaN(employeeId)) return <p className="error">Invalid employee id</p>;

  return (
    <div className="page">
      <div className="page-heading">
        <div>
          <p className="eyebrow">PEOPLE OPERATIONS <span /> EMPLOYEE PROFILE</p>
          <h1>Employee profile</h1>
          <p className="page-description">
            Review and update the details for employee <strong>#{employeeId}</strong>.
          </p>
        </div>
        <div className="profile-avatar" aria-hidden="true">E</div>
      </div>

      <section className="form-card" aria-labelledby="edit-card-title">
        <div className="form-card-heading">
          <div>
            <p className="card-eyebrow">PROFILE SETTINGS</p>
            <h2 id="edit-card-title">Personal and role details</h2>
          </div>
          <span className="record-badge"><span className="status-dot" /> Active record</span>
        </div>
        <EditEmployeeForm id={employeeId} />
      </section>
    </div>
  );
}