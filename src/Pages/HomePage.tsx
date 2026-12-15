import styled from "styled-components";

const DivImg = styled.div`
    background-image: url("https://images.unsplash.com/vector-1757394158090-f76e0d78d661?fm=jpg&q=60&w=3000&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D");
    background-size: cover;
    background-position: center;
    background-repeat: no-repeat;
    background-color: black;
    transition: all 0.5s;

    /* 가로 100%(최대 1000px) 및 남은 세로 공간 최대 커버 */
    width: 100%;
    height: calc(100dvh - 220px); /* 헤더, 푸터, 패딩 높이를 제외한 만큼 꽉 채움 */
    min-height: 400px; /* 화면이 작아져도 최소 높이 보장 */
    border-radius: 12px; /* 필요시 모서리 둥글게 */
`;
function HomePage() {
    return (
        <DivImg />
    );
}
export default HomePage;
