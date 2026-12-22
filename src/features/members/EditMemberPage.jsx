import { useEffect, useMemo, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate, useParams } from 'react-router-dom';
import swal from 'sweetalert';
import { editMemberRequest, editMemberSuccess } from '../../store/actions';

export const EditMemberPage = () => {
  const { id } = useParams();
  const data = useSelector((state) => state.data);
  const member = data.find((item) => item.id === id);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [name, setName] = useState(member?.name ?? '');
  const [email, setEmail] = useState(member?.email ?? '');
  const [role, setRole] = useState(member?.role ?? '');

  const isChanged = useMemo(
    () => Boolean(member) && (name !== member.name || email !== member.email || role !== member.role),
    [member, name, email, role]
  );
  const isValid = name.trim() !== '' && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()) && role.trim() !== '';

  useEffect(() => {
    if (!member) navigate('/', { replace: true });
  }, [member, navigate]);

  if (!member) return null;

  const saveMember = (event) => {
    event.preventDefault();
    if (!isChanged || !isValid) return;
    dispatch(editMemberRequest());
    dispatch(editMemberSuccess(data.map((item) => item.id === id
      ? { ...item, name: name.trim(), email: email.trim(), role: role.trim() }
      : item
    )));
    navigate('/');
    swal('Member', 'Changes saved successfully', 'success');
  };

  return (
    <div className="container">
      <form onSubmit={saveMember}>
        <div className="edit-fields">
          <label>Name<input type="text" value={name} onChange={(event) => setName(event.target.value)} required /></label>
          <label>Email<input type="email" value={email} onChange={(event) => setEmail(event.target.value)} required /></label>
          <label>Role<input type="text" value={role} onChange={(event) => setRole(event.target.value)} required /></label>
        </div>
        <div className="buttons-align">
          <button type="submit" disabled={!isChanged || !isValid} id="editBtn">Save</button>
          <button type="button" onClick={() => navigate('/')} id="cancelBtn">Cancel</button>
        </div>
      </form>
    </div>
  );
};
