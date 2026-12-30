import { type ReactNode, useEffect, useState } from "react";
import { useAuthStore } from "../../stores/authStore.ts";
import userApi from "../../api/user/userApi.ts";

type Props = {
    children: ReactNode;
}

function AuthProvider({ children }:Props) {
    // AuthProvider는 화면에는 아무런 영향을 주지 않고.
    // 자식으로 들어온 녀석을 화면에 출력해줄 뿐.

    // 토큰을 체크하고, 사용자 정보를 검증하는 일을 함

    // 백엔드에게 확인이 끝나지 않았을 때에는 화면이 아무것도 그려지지 않게 하고
    // 백엔드에게 확인이 끝나면 화면이 그려지도록 하는 '상태'를 저장하는 state
    const [initialized, setInitialized] = useState(true);
    const {isLoggedIn, token, updateUser, logout} = useAuthStore();

    useEffect(() => {
        const checkAuthValidity = async () => {
            if (isLoggedIn && token) {
                try {
                    const result = await userApi.getMy();
                    // AuthStore에 저장이 되어져 있는 user의 최신 정보를 갱신
                    updateUser(result);
                } catch (error) {
                    console.log(error);
                    logout();
                }
            }
            setInitialized(false);
        }
        checkAuthValidity().then(()=>{});
    }, []);

    if (initialized) return null;

    return <>{children}</>;
}

export default AuthProvider