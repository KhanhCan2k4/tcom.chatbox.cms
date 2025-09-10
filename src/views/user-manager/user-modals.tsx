import { ModalCustom } from "../../components/common";
import type { CreateUserDto, User } from "../../models/user";
import type { IModal } from "../../constants/interfaces";
import EditContainer from "../../views/user-manager/edit-container";
import MODAL_TYPES from "../../constants/modal-type";
import { useEffect, useState } from "react";
import UserApi from "../../api/user-api";
import USER_STATUS from "../../constants/user-status";

type TUserModalsProps = {
  modal: IModal<User> | null;
  setModal: React.Dispatch<React.SetStateAction<IModal<User> | null>>;
};

export default function UserModals({ modal, setModal }: TUserModalsProps) {
  const [user, setUser] = useState<User | null>(null);
  const [userTemp, setUserTemp] = useState<CreateUserDto>();
  const [loading, setLoading] = useState(false);

  const handleCreatUser = async (newUser?: CreateUserDto) => {
    if (newUser) {
      setLoading(true);
      const res = await UserApi.createUser(newUser);
      if (res.statusCode === 200) {
        modal?.onConfirm?.();
        setLoading(false);
        setModal(null);
      }
    }
  };

  const handleEditUser = async (editUser?: CreateUserDto) => {
    if (editUser) {
      setLoading(true);
      const res = await UserApi.updateUser(editUser);
      if (res.statusCode === 200) {
        modal?.onConfirm?.();
        setLoading(false);
        setModal(null);
      }
    }
  };

  const handleDeleteUser = async (userId: string) => {
    setLoading(true);
    const res = await UserApi.deleteUser(userId);
    if (res.statusCode === 200) {
      modal?.onConfirm?.();
      setLoading(false);
      setModal(null);
    }
  };

  const handleUpdateStatus = (editUser: User) => {
    const newStatus =
      editUser.status === USER_STATUS.ACTIVE
        ? USER_STATUS.BLOCK
        : USER_STATUS.ACTIVE;

    const dto: CreateUserDto = {
      email: editUser.email,
      fullname: editUser.fullname,
      password: "",
      roleId: editUser.role.id,
      status: newStatus,
      userId: editUser.id,
    };

    handleEditUser(dto);
  };

  const handleGetUser = async (userId: string) => {
    setLoading(true);
    const res = await UserApi.getUserById(userId);
    if (res.statusCode === 200) {
      setUser(res.data);
      setLoading(false);
    }
  };

  useEffect(() => {
    if (modal?.type === MODAL_TYPES.VIEW && modal?.data?.id) {
      handleGetUser(modal.data.id);
    }
  }, [modal]);

  return (
    <>
      {/* View Modal */}
      {modal?.type === MODAL_TYPES.VIEW && modal.data && (
        <ModalCustom
          title="User"
          size="lg"
          open
          onClose={() => setModal(null)}
          isLoading={loading}
        >
          <EditContainer userData={modal.data} isView={true} />
        </ModalCustom>
      )}

      {/* Create Modal */}
      {modal?.type === MODAL_TYPES.CREATE && (
        <ModalCustom
          title="Create User"
          size="lg"
          open
          onClose={() => setModal(null)}
          isLoading={loading}
          buttons={[
            {
              label: "Cancel",
              variant: "outline",
              color: "red",
              onClick: () => setModal(null),
              size: "sm",
            },
            {
              label: "Save",
              variant: "outline",
              color: "blue",
              size: "sm",
              onClick: () => handleCreatUser(userTemp),
              disabled: false,
            },
          ]}
        >
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleCreatUser(userTemp);
            }}
          >
            <EditContainer handleUpdate={setUserTemp} />
          </form>
        </ModalCustom>
      )}

      {/* Edit Modal */}
      {modal?.type === MODAL_TYPES.EDIT && modal.data && (
        <ModalCustom
          title="Edit User"
          size="lg"
          open
          onClose={() => setModal(null)}
          buttons={[
            {
              label: "Cancel",
              variant: "outline",
              color: "red",
              onClick: () => setModal(null),
              size: "sm",
            },
            {
              label: "Save",
              variant: "outline",
              color: "blue",
              size: "sm",
              onClick: () => handleEditUser(userTemp),
            },
          ]}
        >
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleEditUser(userTemp);
            }}
          >
            <EditContainer
              userData={modal.data as User}
              handleUpdate={setUserTemp}
            />
          </form>
        </ModalCustom>
      )}

      {/* Block / Active Modal */}
      {modal &&
        modal.type === MODAL_TYPES.BLOCK &&
        modal.data &&
        modal.content && (
          <ModalCustom
            title={modal.content.title}
            description={modal.content.description}
            open
            onClose={() => setModal(null)}
            buttons={[
              {
                label: "Cancel",
                variant: "outline",
                onClick: () => setModal(null),
                size: "sm",
              },
              {
                label: "OK",
                variant: "outline",
                color: "red",
                onClick: () => {
                  handleUpdateStatus(modal.data as User);
                },
                size: "sm",
              },
            ]}
          />
        )}

      {/* Delete Modal */}
      {modal && modal.type === MODAL_TYPES.DELETE && modal.data && (
        <ModalCustom
          title={`Delete ${(modal.data as User).fullname}?`}
          description={`Do you want to delete this user ${(modal.data as User).fullname}?`}
          open
          onClose={() => setModal(null)}
          isLoading={loading}
          buttons={[
            {
              label: "Cancel",
              variant: "outline",
              onClick: () => setModal(null),
              size: "sm",
            },
            {
              label: "OK",
              variant: "outline",
              color: "red",
              onClick: () => {
                handleDeleteUser((modal.data as User).id);
              },
              size: "sm",
            },
          ]}
        />
      )}
    </>
  );
}
