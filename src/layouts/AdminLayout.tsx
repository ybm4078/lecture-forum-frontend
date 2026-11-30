import styled from "styled-components";
import { Outlet } from "react-router";

const AdminContainer = styled.div`
    display: flex;
    min-height: 100dvh;
    background-color: ${props => props.theme.color.background.default};
`;

const AdminSidebar = styled.aside`
    width: 260px;
    background-color: ${props => props.theme.color.background.paper};
    border-right: 1px solid ${props => props.theme.color.divider};
    display: flex;
    flex-direction: column;
`;

const AdminMain = styled.main`
    flex: 1;
    padding: 32px;
    overflow: auto;
`;

function AdminLayout() {
    return (
        <AdminContainer>
            <AdminSidebar></AdminSidebar>
            <AdminMain>
                <Outlet />
            </AdminMain>
        </AdminContainer>
    );
}

export default AdminLayout;
