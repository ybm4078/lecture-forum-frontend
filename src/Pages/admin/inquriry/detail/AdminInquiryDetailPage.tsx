import { useNavigate, useParams } from "react-router";
import { useCallback, useEffect, useState } from "react";
import type { Inquiry } from "../../../../types/inquiry.type.ts";
import adminInquiryApi from "../../../../api/admin/adminInquiryApi.ts";
import {
    DetailContent,
    DetailHeader,
    DetailWrapper,
    PostContainer,
    PostInfo,
    PostTitle,
} from "../../../../styles/PostStyles.tsx";
import { AdminButtonGroup } from "../../../../styles/AdminStyles.tsx";
import Button from "../../../../components/common/button/Button.tsx";
import AdminInquiryAnswerBox from "../../../../components/inquiry/AdminInquiryAnswerBox.tsx";
import AdminInquiryAnswerForm from "../../../../components/inquiry/AdminInquiryAnswerForm.tsx";

function AdminInquiryDetailPage() {
    const { inquiryId } = useParams<{ inquiryId: string }>();
    const navigate = useNavigate();

    const [inquiry, setInquiry] = useState<Inquiry | null>(null);
    const [isEdit, setIsEdit] = useState(false);

    // useCallBack을 안 썼을 때의 문제점
    // loadInquiry은 AdminInquiryDetailPage가 화면에 뜰 때 1번 밖에 안 만들어짐
    // 이건, inquiryId가 바뀌어도 loadInquiry 함수는 달라지지 않음
    // useEffect와 동일하게 useCallback 의존성 배열을 맞춰서 useEffect가 재발동될 때 새로운 loadInquiry를 만들어서 쓰도록

    const loadInquiry = useCallback(async () => {
        const parseId = Number(inquiryId);
        if (isNaN(parseId)) return;

        try {
            const result = await adminInquiryApi.getInquiry(parseId);
            setInquiry(result);
        } catch (error) {
            console.log(error);
            alert("1:1 문의글을 불러오는데 실패했습니다.");
        }
    }, [inquiryId]);

    useEffect(() => {
        loadInquiry().then(() => {});
    }, [inquiryId]);

    if (!inquiry) return null;

    return (
        <PostContainer>
            <DetailWrapper>
                <DetailHeader>
                    <PostTitle>{inquiry.title}</PostTitle>
                    <PostInfo>
                        <div className={"left-info"}>
                            <span>
                                {new Date(inquiry.createdAt).toLocaleString("ko-KR", {
                                    year: "numeric",
                                    month: "2-digit",
                                    day: "2-digit",
                                    hour: "2-digit",
                                    minute: "2-digit",
                                })}
                            </span>
                            <span>
                                <b>{inquiry.user && inquiry.user.nickname}</b>
                            </span>
                        </div>
                    </PostInfo>
                </DetailHeader>
                <DetailContent>{inquiry.content}</DetailContent>

                {inquiry.answer && !isEdit ? (
                    <AdminInquiryAnswerBox
                        inquiry={inquiry}
                        loadInquiry={loadInquiry}
                        setIsEdit={setIsEdit}
                    />
                ) : (
                    <AdminInquiryAnswerForm
                        inquiry={inquiry}
                        loadInquiry={loadInquiry}
                        isEdit={isEdit}
                        setIsEdit={setIsEdit}
                    />
                )}

                <AdminButtonGroup $align={"right"}>
                    <Button
                        color={"secondary"}
                        variant={"contained"}
                        onClick={() => navigate(`/admin/inquiry`)}
                        style={{ marginTop: "10px" }}>
                        목록으로
                    </Button>
                </AdminButtonGroup>
            </DetailWrapper>
        </PostContainer>
    );
}

export default AdminInquiryDetailPage;