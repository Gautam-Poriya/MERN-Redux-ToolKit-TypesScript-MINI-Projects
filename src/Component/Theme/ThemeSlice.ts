import {createSlice} from '@reduxjs/toolkit'

export type ThemeState={
    mode:'light' |'dark'
}

const initialState:ThemeState={
    mode:'light'
}

const ThemeSlice=createSlice({
    name:'theme',
    initialState,
    reducers:{
        toggleTheme(state){
            state.mode=state.mode==='light'?'dark':'light'
        }
    }
})

export const {toggleTheme}=ThemeSlice.actions
export default ThemeSlice.reducer 