import { configureStore } from '@reduxjs/toolkit'
import { rootReducer } from './root-reducer'
import { middlewares } from './middleware'

export const store = configureStore({
  reducer: rootReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: ['persist/PERSIST', 'persist/REHYDRATE'],
      },
    }).concat(middlewares),
  devTools: import.meta.env.DEV,
})
