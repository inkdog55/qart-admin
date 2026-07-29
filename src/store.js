import {combineReducers, configureStore, createSlice} from '@reduxjs/toolkit'
import { persistReducer } from "redux-persist";
import storage from 'redux-persist/lib/storage'


let isAdmin = createSlice({
  name : 'isAdmin',
  initialState : {value : false},
  reducers : {
    setIsAdmin(state, action) {
      state.value = action.payload
    }
  }
})

let inquiry = createSlice({
  name : 'inquiry',
  initialState : {
    items : []
  },
  reducers : {
    setInquiry(state, action) {
      state.items = action.payload
    }
  }
})

const reducers = combineReducers({
  isAdmin : isAdmin.reducer,
  inquiry : inquiry.reducer
})


const persistConfig = {
  key: 'root',
  storage,
  whitelist:['isAdmin']
};


const persistedReducer = persistReducer(persistConfig, reducers);

export let {setIsAdmin} = isAdmin.actions
export let {setInquiry} = inquiry.actions

export default configureStore({
  reducer : persistedReducer,
})