import { useEffect, useState } from "react";
import { validateValue } from "../../utils/validation";
import { InputCustom } from "../../components/common";
import type { TUserPayload } from "../../api/user-api";
import type { TRole } from "../../api/role-api";
import FilterTabs from "../../components/common/filter-tabs";

type TUserModalProps = {
  isEditing: boolean;
  newUser: TUserPayload;
  setNewUser: (user: TUserPayload) => void;
  roles: TRole[];
  triggerValidation: boolean;
  onValidChange?: (isValid: boolean) => void;
};
export function UserModal({
  isEditing,
  newUser,
  setNewUser,
  roles,
  triggerValidation,
  onValidChange,
}: TUserModalProps) {
  const [fullname, setFullname] = useState(newUser.fullname ?? "");
  const [email, setEmail] = useState(newUser.email ?? "");
  const [password, setPassword] = useState(newUser.password ?? "");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [roleId, setRoleId] = useState(newUser.roleId ?? "");

  const [fullnameError, setFullnameError] = useState<string | null>(null);
  const [emailError, setEmailError] = useState<string | null>(null);
  const [passwordError, setPasswordError] = useState<string | null>(null);
  const [confirmPasswordError, setConfirmPasswordError] = useState<
    string | null
  >(null);
  const [roleIdError, setRoleIdError] = useState<string | null>(null);

  const [fullnameTouched, setFullnameTouched] = useState(false);
  const [emailTouched, setEmailTouched] = useState(false);
  const [passwordTouched, setPasswordTouched] = useState(false);
  const [confirmPasswordTouched, setConfirmPasswordTouched] = useState(false);
  const [roleTouched, setRoleTouched] = useState(false);

  useEffect(() => {
    const formHasError =
      Boolean(fullnameError) ||
      Boolean(emailError) ||
      Boolean(passwordError) ||
      Boolean(confirmPasswordError) ||
      Boolean(roleIdError);

    const isValid = !formHasError;

    if (onValidChange) {
      onValidChange(isValid);
    }
  }, [
    fullnameError,
    emailError,
    passwordError,
    roleIdError,
    confirmPasswordError,
    onValidChange,
  ]);

  useEffect(() => {
    const needRequired = !isEditing && (triggerValidation || fullnameTouched);
    const err = validateValue(fullname, "text", {
      minLength: 0,
      maxLength: 50,
      required: needRequired,
    });
    setFullnameError(err);
    if (!err) {
      setNewUser({
        ...newUser,
        fullname: fullname.trim() !== "" ? fullname : "",
      });
    }
  }, [fullname, triggerValidation, fullnameTouched, isEditing]);

  useEffect(() => {
    const needRequired = !isEditing && (triggerValidation || emailTouched);
    const err = validateValue(email, "email", {
      minLength: 0,
      maxLength: 50,
      required: needRequired,
    });
    setEmailError(err);
    if (!err) {
      setNewUser({
        ...newUser,
        email: email.trim() !== "" ? email : "",
      });
    }
  }, [email, triggerValidation, emailTouched, isEditing]);

  useEffect(() => {
    const needRequired = !isEditing && (triggerValidation || passwordTouched);
    const err = validateValue(password, "password", {
      minLength: 0,
      maxLength: 50,
      required: needRequired,
    });
    setPasswordError(err);
    if (!err) {
      setNewUser({
        ...newUser,
        password: password.trim() !== "" ? password : "",
      });
    }
  }, [password, triggerValidation, passwordTouched, isEditing]);

  useEffect(() => {
    const needRequired =
      !isEditing && (triggerValidation || confirmPasswordTouched);

    const err = validateValue(confirmPassword, "password", {
      minLength: 0,
      maxLength: 50,
      required: needRequired,
    });

    if (err) {
      setConfirmPasswordError(err);
      return;
    }

    if (password === "" || confirmPassword === "") {
      setConfirmPasswordError(null);
      return;
    }

    if (password !== confirmPassword) {
      setConfirmPasswordError("Passwords do not match");
      return;
    }

    setConfirmPasswordError(null);
  }, [
    confirmPassword,
    password,
    triggerValidation,
    confirmPasswordTouched,
    isEditing,
  ]);

  useEffect(() => {
    const needRequired = !isEditing && (triggerValidation || roleTouched);
    const err = validateValue(roleId, "text", {
      minLength: 0,
      maxLength: 50,
      required: needRequired,
    });
    setRoleIdError(err);
    if (!err) {
      setNewUser({
        ...newUser,
        roleId: roleId.trim() !== "" ? roleId : "",
      });
    }
  }, [roleId, triggerValidation, roleTouched, isEditing]);

  return (
    <div className="flex flex-col gap-4">
      <InputCustom
        type="text"
        labelOut="Fullname"
        placeholder="Fullname"
        value={fullname}
        onChange={(e) => setFullname(e.target.value)}
        onBlur={() => setFullnameTouched(true)}
        error={fullnameError ?? undefined}
        isRequire={true}
      />
      <InputCustom
        type="email"
        labelOut="Email"
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        onBlur={() => setEmailTouched(true)}
        error={emailError ?? undefined}
        isRequire={true}
      />

      <InputCustom
        type="password"
        labelOut="Password"
        placeholder="Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        onBlur={() => setPasswordTouched(true)}
        error={passwordError ?? undefined}
        isRequire={!isEditing}
      />
      <InputCustom
        type="password"
        labelOut="Confirm Password"
        placeholder="Confirm Password"
        value={confirmPassword}
        onChange={(e) => setConfirmPassword(e.target.value)}
        onBlur={() => setConfirmPasswordTouched(true)}
        error={confirmPasswordError ?? undefined}
        isRequire={!isEditing}
      />

      <FilterTabs
        label="Roles"
        tabs={roles.map((tab: TRole) => ({
          label: tab.name,
          value: tab.id,
        }))}
        selectedTab={roleId}
        onSelect={(value: string) => {
          setRoleId(value);
        }}
        error={roleIdError ?? undefined}
        isRequired={!isEditing}
      />
    </div>
  );
}
