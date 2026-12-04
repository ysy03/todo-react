import { useSelector } from "react-redux";
import HomeIndex from "../Home";
import TodoIndex from "../todo/TodoIndex";

function MainIndex(){
    const userinfo = useSelector((state)=>state.user);
    if(userinfo === null){
        return <HomeIndex />
    }else{
        return <TodoIndex />
    }
}

export default MainIndex;