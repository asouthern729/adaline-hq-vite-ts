import { createContext, useReducer } from "react"

type AppCtx = {
  dispatch: React.Dispatch<AppAction>
  headerIconSrc: string
}

type AppState = Omit<AppCtx, 'dispatch'>

type AppAction =
  | { type: 'SET_HEADER_ICON', payload: string }
  | { type: 'RESET_CTX' }

const initialState: AppState = {
  headerIconSrc: ""
}

const AppCtx = createContext<AppCtx>({
  ...initialState,
  dispatch: () => null
})

const RostersReducer = (state: AppState, action: AppAction) => {
  
  switch(action.type) {
    case 'SET_HEADER_ICON':
      return {
        ...state,
        headerIconSrc: action.payload
      }
    case 'RESET_CTX':
      return {
        ...initialState
      }
    default:
      return state
  }
}

export const AppProvider = ({ children }: { children: React.ReactNode }) => {
  const [state, dispatch] = useReducer(RostersReducer, initialState)

  return (
    <AppCtx.Provider value={{ ...state, dispatch }}>
      {children}
    </AppCtx.Provider>
  )
}

export default AppCtx