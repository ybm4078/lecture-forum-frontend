import styled from "styled-components";
import MainHeader from "../components/layout/main/MainHeader.tsx";
import MainFooter from "../components/layout/main/MainFooter.tsx";
import { Outlet } from "react-router";

const LayoutWrapper = styled.div`
    display: flex;
    flex-direction: column;
    min-height: 100dvh;
`;

const MainContainer = styled.main`
    flex: 1;
    width: 100%;
    max-width: 1000px;
    margin: 0 auto;
    padding: 20px 10px;

    /* 세로 중앙 고정 및 내부 요소 높이 확장을 위해 추가 */
    display: flex;
    flex-direction: column;
    justify-content: center;
`;

function MainLayout() {
    return (
        <LayoutWrapper>
            <MainHeader />
            <MainContainer>
                <Outlet />
            </MainContainer>
            <MainFooter />
        </LayoutWrapper>
    );
}
export default MainLayout;
