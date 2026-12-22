import { useEffect, useMemo, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { IconContext } from 'react-icons';
import { NavLink } from 'react-router-dom';
import ReactPaginate from 'react-paginate';
import swal from 'sweetalert';
import { DeleteIcon, EditIcon } from './MemberActions';
import {
  deleteCheckedDataRequest,
  deleteCheckedDataSuccess,
  deleteDataRequest,
  deleteDataSuccess
} from '../../store/actions';

const PAGE_SIZE = 10;

export const MembersTable = () => {
  const data = useSelector((store) => store.data);
  const dispatch = useDispatch();
  const [query, setQuery] = useState('');
  const [selectedIds, setSelectedIds] = useState([]);
  const [page, setPage] = useState(0);
  const editIcon = useMemo(() => ({ className: 'editIcon' }), []);
  const deleteIcon = useMemo(() => ({ className: 'deleteIcon' }), []);

  const filteredData = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    if (!normalizedQuery) return data;
    return data.filter(({ name, email, role }) =>
      [name, email, role].some((value) => value.toLowerCase().includes(normalizedQuery))
    );
  }, [data, query]);
  const pageCount = Math.ceil(filteredData.length / PAGE_SIZE);
  const visibleRows = filteredData.slice(page * PAGE_SIZE, (page + 1) * PAGE_SIZE);
  const visibleIds = visibleRows.map(({ id }) => id);
  const allVisibleSelected = visibleIds.length > 0 && visibleIds.every((id) => selectedIds.includes(id));

  useEffect(() => {
    setPage((currentPage) => Math.min(currentPage, Math.max(0, pageCount - 1)));
  }, [pageCount]);

  const toggleRow = (id) => {
    setSelectedIds((current) =>
      current.includes(id) ? current.filter((selectedId) => selectedId !== id) : [...current, id]
    );
  };

  const toggleVisible = () => {
    setSelectedIds((current) =>
      allVisibleSelected
        ? current.filter((id) => !visibleIds.includes(id))
        : [...new Set([...current, ...visibleIds])]
    );
  };

  const deleteSingleMember = (id) => {
    dispatch(deleteDataRequest());
    dispatch(deleteDataSuccess(data.filter((member) => member.id !== id)));
    setSelectedIds((current) => current.filter((selectedId) => selectedId !== id));
    swal('Member', 'Deleted successfully', 'success');
  };

  const deleteSelectedMembers = () => {
    if (selectedIds.length === 0) return;
    dispatch(deleteCheckedDataRequest());
    dispatch(deleteCheckedDataSuccess(selectedIds));
    setSelectedIds([]);
    swal('Members', 'Deleted successfully', 'success');
  };

  return (
    <section className="container" aria-label="Member management">
      <label className="sr-only" htmlFor="member-search">Search members</label>
      <input
        type="search"
        placeholder="Search by name, email or role"
        value={query}
        onChange={(event) => { setQuery(event.target.value); setPage(0); }}
        id="member-search"
      />
      {filteredData.length === 0 ? (
        <h3 className="empty-state">No members found.</h3>
      ) : (
        <>
          <div className="table-scroll">
            <table>
              <thead>
                <tr>
                  <th scope="col">
                    <input
                      type="checkbox"
                      aria-label="Select members on this page"
                      checked={allVisibleSelected}
                      onChange={toggleVisible}
                    />
                  </th>
                  <th scope="col">Name</th>
                  <th scope="col">Email</th>
                  <th scope="col">Role</th>
                  <th scope="col">Actions</th>
                </tr>
              </thead>
              <tbody>
                {visibleRows.map((member) => (
                  <tr key={member.id}>
                    <td>
                      <input
                        type="checkbox"
                        aria-label={`Select ${member.name}`}
                        checked={selectedIds.includes(member.id)}
                        onChange={() => toggleRow(member.id)}
                      />
                    </td>
                    <td>{member.name}</td>
                    <td>{member.email}</td>
                    <td className="text-capitalize">{member.role}</td>
                    <td>
                      <div className="buttons-align">
                        <NavLink to={`edit/${member.id}`} aria-label={`Edit ${member.name}`}>
                          <IconContext.Provider value={editIcon}><EditIcon /></IconContext.Provider>
                        </NavLink>
                        <button
                          type="button"
                          className="icon-button"
                          onClick={() => deleteSingleMember(member.id)}
                          aria-label={`Delete ${member.name}`}
                        >
                          <IconContext.Provider value={deleteIcon}><DeleteIcon /></IconContext.Provider>
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <button
            type="button"
            onClick={deleteSelectedMembers}
            id="deleteChecked"
            disabled={selectedIds.length === 0}
          >
            Delete Selected ({selectedIds.length})
          </button>
          {pageCount > 1 && (
            <ReactPaginate
              previousLabel="Previous"
              nextLabel="Next"
              pageCount={pageCount}
              forcePage={page}
              containerClassName="pagination justify-content-center"
              pageClassName="page-item"
              pageLinkClassName="page-link"
              previousClassName="page-item"
              previousLinkClassName="page-link"
              nextClassName="page-item"
              nextLinkClassName="page-link"
              breakClassName="page-item"
              breakLinkClassName="page-link"
              activeClassName="active"
              onPageChange={({ selected }) => setPage(selected)}
            />
          )}
        </>
      )}
    </section>
  );
};
