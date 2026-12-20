import {
    type AdminCreateUserInputType,
    adminCreateUserSchema,
} from "../../../../schemas/admin/user/adminCreateUserShema.ts";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
    AdminButtonGroup,
    AdminContainer,
    AdminForm,
    AdminPageHeader,
    AdminTitle,
} from "../../../../styles/AdminStyles.tsx";
import Card from "../../../../components/common/card/Card.tsx";
import InputGroup from "../../../../components/common/input/InputGroup.tsx";
import SelectGroup from "../../../../components/common/select/SelectGroup.tsx";
import { AuthRootErrorMessage } from "../../../../styles/AuthStyles.tsx";
import Button from "../../../../components/common/button/Button.tsx";
import { genderOptions, roleOptions } from "../../../../types/user.type.ts";
import { Link, useNavigate } from "react-router";
import adminUserApi from "../../../../api/admin/adminUserApi.ts";
import * as axios from "axios";

function AdminUserCreatePage() {
    // 사용자 생성 화면을 출력하기 위해서 해야되는 일

    // react-hook-form => zod
    // 회원가입 스키마를 그대로 쓸 순 없음 회원가입 스키마 + role
    const navigate = useNavigate();

    const {
        register,       // input에 react-hook-form이 관리하고 있는 state를 연결하는 도구 등록 기능
        handleSubmit,   // 제출 직전, 최종 검증하고 통과되면 그 뒤에 우리가 써 놓은 함수로 입력값 전달
        setError,
        formState: { errors, isSubmitting },
    } = useForm<AdminCreateUserInputType>({
        resolver: zodResolver(adminCreateUserSchema),
        mode: "onBlur",
    });
    
    const onsubmit = async (input: AdminCreateUserInputType) => {
        const formattedPhone = input.phoneNumber
            .replace(/^(\d{3})(\d{4})(\d{4})$/, "$1-$2-$3");

        try {
            await adminUserApi.createUser({
                ...input,
                phoneNumber: formattedPhone,
            }); // 함수를 실행했을 때 return값이 있어도 필요 없으면 안 받아도 됨
            alert("사용자 생성이 완료되었습니다.");
            navigate("/admin/user");
        } catch (error) {
            console.log(error);
            let errorMessage = "회원가입 중 오류가 발생했습니다.";
            if (axios.isAxiosError(error)) {
                errorMessage = error.response?.data?.errorMessage || errorMessage;
            } else if (error instanceof Error) {
                // axios 에러가 아니라 javascript 표준 에러 형식이라면,
                errorMessage = error.message;
            }
            setError("root", { message: errorMessage });
        }
    };

    return (
        <AdminContainer>
            <AdminPageHeader>
                <AdminTitle>새 사용자 추가</AdminTitle>
            </AdminPageHeader>

            <Card>
                <AdminForm onSubmit={handleSubmit(onsubmit)}>
                    <InputGroup
                        label={"아이디"}
                        id={"username"}
                        errorMessage={errors.username?.message}
                        registerObj={register("username")}
                        placeholder={"4자 이상 필요"}
                    />
                    <InputGroup
                        label={"비밀번호"}
                        id={"password"}
                        errorMessage={errors.username?.message}
                        registerObj={register("password")}
                        placeholder={"6자 이상 필요"}
                        type={"password"}
                    />
                    <InputGroup
                        label={"닉네임"}
                        id={"nickname"}
                        errorMessage={errors.nickname?.message}
                        registerObj={register("nickname")}
                        placeholder={"닉네임을 2자 이상 입력해주세요"}
                    />
                    <InputGroup
                        label={"이메일"}
                        id={"email"}
                        errorMessage={errors.email?.message}
                        registerObj={register("email")}
                        type={"email"}
                    />
                    <InputGroup
                        label={"전화번호"}
                        id={"phoneNumber"}
                        errorMessage={errors.phoneNumber?.message}
                        registerObj={register("phoneNumber")}
                        type={"tel"}
                    />
                    <SelectGroup
                        label={"성별"}
                        id={"gender"}
                        errorMessage={errors.gender?.message}
                        registerObj={register("gender")}
                        options={genderOptions}
                    />
                    <SelectGroup
                        label={"종류"}
                        id={"role"}
                        errorMessage={errors.gender?.message}
                        registerObj={register("role")}
                        options={roleOptions}
                    />

                    {errors.root && (
                        <AuthRootErrorMessage>{errors.root.message}</AuthRootErrorMessage>
                    )}

                    <AdminButtonGroup $align={"right"}>
                        <Button color={"primary"} variant={"text"} as={Link} to={"/admin/user"}>
                            취소
                        </Button>
                        <Button
                            color={"success"}
                            variant={"contained"}
                            type={"submit"}
                            disabled={isSubmitting}>
                            등록
                        </Button>
                    </AdminButtonGroup>
                </AdminForm>
            </Card>
        </AdminContainer>
    );

}

export default AdminUserCreatePage;