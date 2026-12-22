import { useEffect, useRef } from 'react';
import axios from 'axios';
import { useDispatch, useSelector } from 'react-redux';
import { MembersTable } from './MembersTable';
import {
  fetchDataFailure,
  fetchDataRequest,
  fetchDataSuccess
} from '../../store/actions';

const membersUrl =
  'https://geektrust.s3-ap-southeast-1.amazonaws.com/adminui-problem/members.json';

export const MembersPage = () => {
  const loading = useSelector((store) => store.loading);
  const loaded = useSelector((store) => store.loaded);
  const error = useSelector((store) => store.error);
  const dispatch = useDispatch();
  const requestStarted = useRef(false);

  useEffect(() => {
    (async () => {
      try {
        if (loaded || requestStarted.current) return;
        requestStarted.current = true;
        dispatch(fetchDataRequest());
        const response = await axios.get(membersUrl);
        dispatch(fetchDataSuccess(response.data));
      } catch (error) {
        dispatch(fetchDataFailure(error));
        console.error('@@@ Unable fetch members data @@@', error);
      }
    })();
  }, [dispatch, loaded]);

  if (loading) return <h2 role="status">Loading members…</h2>;
  if (error) return <p role="alert">Could not load members. Please refresh to try again.</p>;
  return <MembersTable />;
};
