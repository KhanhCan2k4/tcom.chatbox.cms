import { ModalCustom } from "../../components/common";
import type { User } from "../../models/user";
import type { IModal } from "../../constants/interfaces";
import EditContainer from "../../views/user-manager/edit-container";
import CreateContainer from "./create-container";
import MODAL_TYPES from "../../constants/modal-type";
import { useState } from "react";

type TUserModalsProps = {
  modal: IModal<User> | null;
  setModal: React.Dispatch<React.SetStateAction<IModal<User> | null>>;
};

export default function UserModals({ modal, setModal }: TUserModalsProps) {
  const [userTemp, setUserTemp] = useState<User>();
  return (
    <>
      {/* Create Modal */}
      {modal?.type === MODAL_TYPES.CREATE && (
        <ModalCustom
          title="Create User"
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
              onClick: () => {
                modal.onConfirm?.(userTemp);
                setModal(null);
              },
              disabled: false,
            },
          ]}
        >
          <CreateContainer handleCreate={setUserTemp} />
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
              onClick: () => {
                modal.onConfirm?.(userTemp);
                setModal(null);
              },
            },
          ]}
        >
          <EditContainer
            userData={modal.data as User}
            handleUpdate={setUserTemp}
          />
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
                  modal.onConfirm?.();
                  setModal(null);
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
                // confirmDelete logic
                console.log("Delete user");
                setModal(null);
              },
              size: "sm",
            },
          ]}
        />
      )}
    </>
  );
}
