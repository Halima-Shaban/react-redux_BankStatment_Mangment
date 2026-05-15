export const depositAction = amount => ({
  type: 'DEPOSIT',
  payload: amount,
})

export const withdrawAction = amount => ({
  type: 'WITHDRAW',
  payload: amount,
})

export const loginAction = () => ({
  type: 'LOGIN',
})

export const logoutAction = () => ({
  type: 'LOGOUT',
})
