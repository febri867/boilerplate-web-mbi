import {useNavigate} from "@tanstack/react-router";
import {useState} from "react";

const useHooks = () => {
    const navigate = useNavigate();
    const [showPassword, setShowPassword] = useState(false);
    const [values, setValues] = useState({
        username: "",
        password: "",
    });

    const handleChange =
        (prop: "username" | "password") => (event: React.ChangeEvent<HTMLInputElement>) => {
            setValues({ ...values, [prop]: event.target.value });
        };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        console.log("Login attempt:", values);
        if(values.username === 'mbi' && values.password === 'mbi123') {
            navigate({ to: "/home" });
        }
    };
    return {
        handleSubmit,
        values,
        handleChange,
        showPassword,
        setShowPassword,
    }
}

export default useHooks;