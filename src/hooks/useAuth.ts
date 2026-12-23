import { useDispatch, useSelector } from 'react-redux';
import { login, logout, register } from '../store/authSlice';
import type { AppDispatch, RootState } from '../store/store';

export const useAuth = () => {
    const dispatch = useDispatch<AppDispatch>();
    const { user, status, error } = useSelector((state: RootState) => state.auth);

    return {
        currentUser: user,
        loading: status === 'loading',
        error,
        loginWithEmail: (email: string, password: string) => dispatch(login({ email, password })).unwrap(),
        signUpWithEmail: (email: string, password: string, name: string) =>
            dispatch(register({ email, password, name })).unwrap(),
        logout: () => dispatch(logout()).unwrap(),
    };
};
