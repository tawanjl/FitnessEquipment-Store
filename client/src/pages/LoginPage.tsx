import { useState } from 'react';
import { useDispatch } from 'react-redux';
import { login } from '../store/auth.slice';
import { useNavigate } from 'react-router-dom';


export default function LoginPage() {
  const dispatch = useDispatch<any>();
  const [username,setUsername] = useState('');
  const [password,setPassword] = useState('');
  const navigate = useNavigate()

  const onLogin = async () => {
    await dispatch(login({username,password}));
    navigate('/')
  };

  return (
    <div className="max-w-xs mx-auto space-y-2 p-6 border mt-10 rounded">
      <h2 className="text-xl font-bold">เข้าสู่ระบบ</h2>
      <input className="border p-2 w-full" placeholder="Username"
        onChange={e=>setUsername(e.target.value)}/>
      <input className="border p-2 w-full" type="password" placeholder="Password"
        onChange={e=>setPassword(e.target.value)}/>
      <button onClick={onLogin}
        className="bg-blue-600 text-white w-full py-2 rounded">เข้าสู่ระบบ</button>
    </div>
  );
}
