import { createSlice } from "@reduxjs/toolkit"

const initialState = {
  pastes: localStorage.getItem("pastes")
    ? JSON.parse(localStorage.getItem("pastes"))
    : [],
}

const pasteSlice = createSlice({
  name: "paste",
  initialState,
  reducers: {
    addToPastes: (state, action) => {
      const paste = action.payload
      const index = state.pastes.findIndex(
        (item) => item._id === paste._id
      )

      if (index >= 0) {
        return
      }

      state.pastes.push(paste)
      localStorage.setItem("pastes", JSON.stringify(state.pastes))
    },

    updatePastes: (state, action) => {
      const paste = action.payload
      const index = state.pastes.findIndex(
        (item) => item._id === paste._id
      )

      if (index >= 0) {
        state.pastes[index] = paste
        localStorage.setItem("pastes", JSON.stringify(state.pastes))
      }
    },

    removeFromPastes: (state, action) => {
      const pasteId = action.payload
      const index = state.pastes.findIndex(
        (item) => item._id === pasteId
      )

      if (index >= 0) {
        state.pastes.splice(index, 1)
        localStorage.setItem("pastes", JSON.stringify(state.pastes))
      }
    },

    resetPaste: (state) => {
      state.pastes = []
      localStorage.removeItem("pastes")
    },
  },
})

export const {
  addToPastes,
  removeFromPastes,
  updatePastes,
  resetPaste,
} = pasteSlice.actions

export default pasteSlice.reducer
