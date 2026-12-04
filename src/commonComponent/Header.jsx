import { useDispatch, useSelector } from 'react-redux';
import styles from '../CSSmodule/common/Header.module.css';
import { actions } from '../store/store';

function Header(){

    const userinfo = useSelector((state)=>state.user);
    console.log(userinfo);

    const dispatch = useDispatch();

    return(
        <div className={styles.HeaderFrame}>
            <h1>헤더입니다.</h1>
            {/*.userinfo가 null이면 로그인X 아니면 로그인한 상태 */}
            <div>
                {userinfo !== null ?
                    <div>
                        <h3>{userinfo.nickname}님 반갑습니다.</h3>
                        <button onClick={()=>dispatch(actions.nullUser())}>로그아웃</button>
                    </div>
                 :
                    <button onClick={()=>dispatch(actions.isUser())}>로그인</button>
                 }
            </div>
        </div>
    )
}

export default Header;