import { useState } from 'react';
import { useDispatch } from 'react-redux';
import { registerUser } from '../store/auth.slice';
import { useNavigate } from 'react-router-dom';


export default function RegisterPage() {
  const dispatch = useDispatch<any>();
  const [username,setUsername] = useState('');
  const [password,setPassword] = useState('');
  const navigate = useNavigate()

  const onSave = async () => {
    await dispatch(registerUser({ username,password }));
    navigate('/')
  };

  return (
    <div className="max-w-xs mx-auto space-y-2 p-6 border mt-10 rounded">
      <h2 className="text-xl font-bold">สมัครสมาชิก</h2>
      <input className="border p-2 w-full" placeholder="Username"
        onChange={e=>setUsername(e.target.value)}/>
      <input className="border p-2 w-full" type="password" placeholder="Password"
        onChange={e=>setPassword(e.target.value)}/>
      <button onClick={onSave}
        className="bg-green-600 text-white w-full py-2 rounded">สมัครสมาชิก</button>
    </div>
  );
}
