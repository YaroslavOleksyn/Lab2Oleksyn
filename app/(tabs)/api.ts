export const loginRequest = async (username: string, password: string) => {

  await new Promise(resolve => setTimeout(resolve, 1000));

  if (username === 'admin' && password === '12345') {
    return 'fake-token-12345'; 
  } else {
    throw new Error('Невірний логін або пароль');
  }
};