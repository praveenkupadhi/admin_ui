import { Route, Routes } from 'react-router';
import { MembersPage } from './features/members/MembersPage';
import { EditMemberPage } from './features/members/EditMemberPage';

const routeDetails = Object.freeze([
  {
    path: '/',
    element: <MembersPage />
  },
  {
    path: 'edit/:id',
    element: <EditMemberPage />
  },
  { path: '*', element: <h3>Page Not Found.</h3> }
]);

function Router() {
  return (
    <Routes>
      {routeDetails.map((routeDetail) => (
        <Route
          key={routeDetail.path}
          path={routeDetail.path}
          element={routeDetail.element}
        ></Route>
      ))}
    </Routes>
  );
}

export default Router;
