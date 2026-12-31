import type { Inquiry } from "../../types/inquiry.type.ts";
import { useEffect, useState } from "react";
import { RoleType, type User } from "../../types/user.type.ts";
import type { Post } from "../../types/post.type.ts";
import {
    AdminContainer,
    AdminLoadingText,
    AdminPageHeader,
    AdminTable,
    AdminTd,
    AdminTh,
    AdminTitle,
} from "../../styles/AdminStyles.tsx";
import Card from "../../components/common/card/Card.tsx";
import Button from "../../components/common/button/Button.tsx";
import { Link } from "react-router";
import adminDashboardApi from "../../api/admin/adminDashboardApi.ts";
import Badge from "../../components/common/badge/Badge.tsx";
import { StatCard, StatGrid, StatLabel, StatValue } from "../../styles/DashbordStyles.ts";

function AdminDashboard() {
    const [recentUser, setRecentUser] = useState<User[]>([]);
    const [userTotal, setUserTotal] = useState<number>(0);
    const [userDeletedTotal, setUserDeletedTotal] = useState<number>(0);
    const [recentPost, setRecentPost] = useState<Post[]>([]);
    const [postTotal, setPostTotal] = useState<number>(0);
    const [postDeletedTotal, setPostDeletedTotal] = useState<number>(0);
    const [recentInquiry, setRecentInquiry] = useState<Inquiry[]>([]);
    const [inquiryTotal, setInquiryTotal] = useState<number>(0);
    const [inquiryDeletedTotal, setInquiryDeletedTotal] = useState<number>(0);

    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const loadDashboardDate = async () => {
            try {
                const result = await adminDashboardApi.getDashboard();
                setRecentUser(result.users.list);
                setUserTotal(result.users.total);
                setUserDeletedTotal(result.users.deletedTotal);
                setRecentPost(result.posts.list);
                setPostTotal(result.posts.total);
                setPostDeletedTotal(result.posts.deletedTotal);
                setRecentInquiry(result.inquiry.list);
                setInquiryTotal(result.inquiry.total);
                setInquiryDeletedTotal(result.inquiry.deletedTotal);

            } catch (error) {
                console.log(error);
                alert("최근 정보를 불러오는데 실패했습니다.");
            } finally {
                setIsLoading(false);
            }
        };
        loadDashboardDate().then(()=>{});
    }, []);
    return (
        <AdminContainer>
            <AdminPageHeader>
                <AdminTitle>관리자 대시보드</AdminTitle>
            </AdminPageHeader>

            {isLoading ? (
                <Card>
                    <AdminLoadingText>불러오는 중...</AdminLoadingText>
                </Card>
            ) : (
                <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
                    <Card>
                        <AdminPageHeader>
                            <h3>사용자 추이</h3>
                            <Button color={"primary"} variant={"text"} as={Link} to={"/admin/user"}>
                                전체보기
                            </Button>
                        </AdminPageHeader>
                        <StatGrid>
                            <StatCard>
                                <StatLabel>총 사용자</StatLabel>
                                <StatValue>
                                    {userTotal.toLocaleString()}
                                    <span>명</span>
                                </StatValue>
                            </StatCard>

                            <StatCard>
                                <StatLabel>정상 사용자</StatLabel>
                                <StatValue $variant="active">
                                    {(userTotal - userDeletedTotal).toLocaleString()}
                                    <span>명</span>
                                </StatValue>
                            </StatCard>

                            <StatCard>
                                <StatLabel>탈퇴한 사용자</StatLabel>
                                <StatValue $variant="deleted">
                                    {userDeletedTotal.toLocaleString()}
                                    <span>명</span>
                                </StatValue>
                            </StatCard>
                        </StatGrid>
                        <AdminTable>
                            <thead>
                                <AdminTh $width={"8%"}>ID</AdminTh>
                                <AdminTh $width={"18%"}>아이디</AdminTh>
                                <AdminTh $width={"20%"}>닉네임</AdminTh>
                                <AdminTh $width={"12%"}>권한</AdminTh>
                                <AdminTh $width={"12%"}>상태</AdminTh>
                                <AdminTh $width={"30%"}>가입일</AdminTh>
                            </thead>
                            <tbody>
                                {recentUser.length === 0 ? (
                                    <tr>
                                        <AdminTd
                                            colSpan={6}
                                            style={{ textAlign: "center", padding: "40px" }}>
                                            최근 가입한 사용자가 없습니다.
                                        </AdminTd>
                                    </tr>
                                ) : (
                                    recentUser.map(user => (
                                        <tr key={user.id}>
                                            <AdminTd>{user.id}</AdminTd>
                                            <AdminTd>{user.username}</AdminTd>
                                            <AdminTd>{user.nickname}</AdminTd>
                                            <AdminTd>
                                                <Badge
                                                    color={
                                                        user.role === RoleType.ADMIN
                                                            ? "error"
                                                            : "primary"
                                                    }>
                                                    {user.role === RoleType.ADMIN
                                                        ? "관리자"
                                                        : "일반"}
                                                </Badge>
                                            </AdminTd>
                                            <AdminTd>
                                                <Badge
                                                    color={user.deletedAt ? "default" : "success"}>
                                                    {user.deletedAt ? "탈퇴" : "정상"}
                                                </Badge>
                                            </AdminTd>
                                            <AdminTd>
                                                {new Date(user.createdAt).toLocaleString()}
                                            </AdminTd>
                                        </tr>
                                    ))
                                )}
                            </tbody>
                        </AdminTable>
                    </Card>
                    <Card>
                        <AdminPageHeader>
                            <h3>게시글 추이</h3>
                            <Button color={"primary"} variant={"text"} as={Link} to={"/admin"}>
                                미구현
                            </Button>
                        </AdminPageHeader>
                        <StatGrid>
                            <StatCard>
                                <StatLabel>총 게시글</StatLabel>
                                <StatValue>
                                    {(postTotal + postDeletedTotal).toLocaleString()}
                                    <span>개</span>
                                </StatValue>
                            </StatCard>

                            <StatCard>
                                <StatLabel>일반 게시글</StatLabel>
                                <StatValue $variant="active">
                                    {postTotal.toLocaleString()}
                                    <span>개</span>
                                </StatValue>
                            </StatCard>

                            <StatCard>
                                <StatLabel>삭제한 게시글</StatLabel>
                                <StatValue $variant="deleted">
                                    {postDeletedTotal.toLocaleString()}
                                    <span>개</span>
                                </StatValue>
                            </StatCard>
                        </StatGrid>
                        <AdminTable>
                            <thead>
                                <AdminTh $width="8%">ID</AdminTh>
                                <AdminTh $width="44%">제목</AdminTh>
                                <AdminTh $width="18%">작성자</AdminTh>
                                <AdminTh $width="30%">작성일</AdminTh>
                            </thead>
                            <tbody>
                                {recentPost.length === 0 ? (
                                    <tr>
                                        <AdminTd
                                            colSpan={4}
                                            style={{ textAlign: "center", padding: "40px" }}>
                                            최근 등록된 게시글이 없습니다.
                                        </AdminTd>
                                    </tr>
                                ) : (
                                    recentPost.map(post => (
                                        <tr key={post.id}>
                                            <AdminTd>{post.id}</AdminTd>
                                            <AdminTd>
                                                <Link to={`/post/${post.id}`}>{post.title}</Link>
                                            </AdminTd>
                                            <AdminTd>{post.user?.nickname}</AdminTd>
                                            <AdminTd>
                                                {post.createdAt
                                                    ? new Date(post.createdAt).toLocaleString()
                                                    : "-"}
                                            </AdminTd>
                                        </tr>
                                    ))
                                )}
                            </tbody>
                        </AdminTable>
                    </Card>
                    <Card>
                        <AdminPageHeader>
                            <h3>1:1 문의 추이</h3>
                            <Button
                                color={"primary"}
                                variant={"text"}
                                as={Link}
                                to={"/admin/inquiry"}>
                                전체보기
                            </Button>
                        </AdminPageHeader>
                        <StatGrid>
                            <StatCard>
                                <StatLabel>총 문의</StatLabel>
                                <StatValue>
                                    {inquiryTotal.toLocaleString()}
                                    <span>개</span>
                                </StatValue>
                            </StatCard>

                            <StatCard>
                                <StatLabel>답변 완료 문의</StatLabel>
                                <StatValue $variant="active">
                                    {inquiryDeletedTotal.toLocaleString()}
                                    <span>개</span>
                                </StatValue>
                            </StatCard>

                            <StatCard>
                                <StatLabel>대기중인 문의</StatLabel>
                                <StatValue $variant="deleted">
                                    {(inquiryTotal - inquiryDeletedTotal).toLocaleString()}
                                    <span>개</span>
                                </StatValue>
                            </StatCard>
                        </StatGrid>
                        <AdminTable>
                            <thead>
                                <AdminTh $width="8\%">ID</AdminTh>
                                <AdminTh $width="44\%">제목</AdminTh>
                                <AdminTh $width="18\%">작성자</AdminTh>
                                <AdminTh $width="12\%">상태</AdminTh>
                                <AdminTh $width="18\%">등록일</AdminTh>
                            </thead>
                            <tbody>
                                {recentInquiry.length === 0 ? (
                                    <tr>
                                        <AdminTd
                                            colSpan={5}
                                            style={{ textAlign: "center", padding: "40px" }}>
                                            최근 등록된 1:1 문의가 없습니다.
                                        </AdminTd>
                                    </tr>
                                ) : (
                                    recentInquiry.map(inquiry => (
                                        <tr key={inquiry.id}>
                                            <AdminTd>{inquiry.id}</AdminTd>
                                            <AdminTd>
                                                <Link to={`/admin/inquiry/${inquiry.id}`}>
                                                    {inquiry.title}
                                                </Link>
                                            </AdminTd>
                                            <AdminTd>{inquiry.user?.nickname ?? "-"}</AdminTd>
                                            <AdminTd>
                                                <Badge
                                                    color={inquiry.answer ? "success" : "warning"}>
                                                    {inquiry.answer ? "답변완료" : "대기중"}
                                                </Badge>
                                            </AdminTd>
                                            <AdminTd>
                                                {new Date(inquiry.createdAt).toLocaleString()}
                                            </AdminTd>
                                        </tr>
                                    ))
                                )}
                            </tbody>
                        </AdminTable>
                    </Card>
                </div>
            )}
        </AdminContainer>
    );
}

export default AdminDashboard;