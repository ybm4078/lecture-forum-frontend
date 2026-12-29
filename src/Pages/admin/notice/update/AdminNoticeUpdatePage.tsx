import { useNavigate, useParams } from "react-router";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useEffect } from "react";
import {
    FormDivider,
    FormWrapper,
    PostContainer,
    PostPageHeader,
    PostTitle,
} from "../../../../styles/PostStyles.tsx";
import InputGroup from "../../../../components/common/input/InputGroup.tsx";
import TextareaGroup from "../../../../components/common/textarea/TextareaGroup.tsx";
import { AdminButtonGroup } from "../../../../styles/AdminStyles.tsx";
import Button from "../../../../components/common/button/Button.tsx";
import adminNoticeApi from "../../../../api/admin/adminNoticeApi.ts";
import NoticeApi from "../../../../api/user/noticeApi.ts";
import { type NoticeInputType, noticeSchema } from "../../../../schemas/notice/noticeSchema.ts";

function AdminNoticeUpdatePage() {
    const { id } = useParams<{ id: string }>();
    const navigate = useNavigate();

    const {
        register,
        handleSubmit,
        setValues,
        formState: { errors, isSubmitting },
    } = useForm<NoticeInputType>({
        resolver: zodResolver(noticeSchema),
        mode: "onBlur",
    });

    useEffect(() => {
        const loadNotice = async () => {
            const noticeId = Number(id);
            if (isNaN(noticeId)) return;

            try {
                const result = await NoticeApi.getNoticeById(noticeId);
                setValues({
                    title: result.title,
                    content: result.content,
                });
            } catch (error) {
                console.log(error);
                alert("게시글을 불러오는데 실패했습니다.");
            }
        };

        loadNotice().then(() => {});
    }, [id]);

    const onSubmit = async (input: NoticeInputType) => {
        try {
            await adminNoticeApi.updateNotice(Number(id), input);
            navigate(`/admin/notice/${id}`);
        } catch (error) {
            console.log(error);
            alert("글 수정이 실패되었습니다.");
        }
    };

    return (
        <PostContainer>
            <PostPageHeader>
                <PostTitle>공지사항 수정</PostTitle>
            </PostPageHeader>
            <FormWrapper onSubmit={handleSubmit(onSubmit)}>
                <InputGroup
                    label={"공지사항 제목"}
                    id={"title"}
                    placeholder={"예시) 공지사항 제목"}
                    errorMessage={errors.title?.message}
                    registerObj={register("title")}
                />
                <TextareaGroup
                    label={"공지사항 발제 (본문)"}
                    id={"content"}
                    placeholder={"공지사항 발제."}
                    errorMessage={errors.content?.message}
                    registerObj={register("content")}
                />
                <FormDivider />

                <AdminButtonGroup $align={"right"}>
                    <Button
                        color={"primary"}
                        variant={"text"}
                        type={"button"}
                        onClick={() => navigate(-1)}>
                        취소
                    </Button>
                    <Button
                        color={"primary"}
                        variant={"contained"}
                        type={"submit"}
                        disabled={isSubmitting}>
                        등록
                    </Button>
                </AdminButtonGroup>
            </FormWrapper>
        </PostContainer>
    );
}

export default AdminNoticeUpdatePage;
