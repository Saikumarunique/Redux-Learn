import { createStore } from 'redux';

const statedata = {
    user: {
        username: "SAIKUMAR",
        balance: 25000,
    },
};

export const AddMoney = (amt) => ({
    type: 'AddMoney',
    payload: amt,
});

function Reducer(state = statedata, action) {
    switch (action.type) {
        case 'AddMoney':
            return {
                user: {
                    username: state.user.username,
                    balance: state.user.balance + action.payload,
                }
            };
        default:
            return state
    }
}

const store = createStore(Reducer);
export default store;