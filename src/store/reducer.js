import {
  DELETE_CHECKED_DATA_FAILURE,
  DELETE_CHECKED_DATA_REQUEST,
  DELETE_CHECKED_DATA_SUCCESS,
  DELETE_DATA_FAILURE,
  DELETE_DATA_REQUEST,
  DELETE_DATA_SUCCESS,
  EDIT_MEMBER_FAILURE,
  EDIT_MEMBER_REQUEST,
  EDIT_MEMBER_SUCCESS,
  FETCH_DATA_FAILURE,
  FETCH_DATA_REQUEST,
  FETCH_DATA_SUCCESS,
  SEARCH_DATA_FAILURE,
  SEARCH_DATA_REQUEST,
  SEARCH_DATA_SUCCESS
} from './actionTypes';

const initState = {
  data: [],
  loaded: false,
  loading: true,
  error: null
};

export const reducer = (store = initState, { type, payload }) => {
  switch (type) {
    case FETCH_DATA_REQUEST:
      return { ...store, loading: true };
    case FETCH_DATA_SUCCESS:
      return { ...store, data: payload, loaded: true, loading: false, error: null };
    case FETCH_DATA_FAILURE:
      return { ...store, loaded: true, error: payload, loading: false };
    case SEARCH_DATA_REQUEST:
      return store;
    case SEARCH_DATA_SUCCESS:
      return store;
    case SEARCH_DATA_FAILURE:
      return { ...store, error: payload, loading: false };
    case EDIT_MEMBER_REQUEST:
      return store;
    case EDIT_MEMBER_SUCCESS:
      return { ...store, data: payload, loading: false, error: null };
    case EDIT_MEMBER_FAILURE:
      return { ...store, error: payload, loading: false };
    case DELETE_DATA_REQUEST:
      return store;
    case DELETE_DATA_SUCCESS:
      return { ...store, data: payload, loading: false, error: null };
    case DELETE_DATA_FAILURE:
      return { ...store, error: payload, loading: false };
    case DELETE_CHECKED_DATA_REQUEST:
      return store;
    case DELETE_CHECKED_DATA_SUCCESS:
      return {
        ...store,
        data: store.data.filter((d) => !payload.includes(d.id)),
        loading: false,
        error: null
      };
    case DELETE_CHECKED_DATA_FAILURE:
      return { ...store, error: payload, loading: false };
    default:
      return store;
  }
};
