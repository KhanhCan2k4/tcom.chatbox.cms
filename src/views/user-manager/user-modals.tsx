import { ModalCustom } from "../../components/common";
import type { User } from "../../models/user";
import type { IModalContent } from "../../constants/interfaces";
import EditContainer from "../../views/user-manager/edit-container";

type TUserModalsProps = {
  user?: User;
  editModal: boolean;
  setEditModal: (open: boolean) => void;
  handleUpdateUser: () => void;

  showModalBlock?: IModalContent;
  setShowModalBlock: (modal?: IModalContent) => void;
  confirmBlock: () => void;

  showModalDelete: boolean;
  setShowModalDelete: (open: boolean) => void;
  confirmDelete: () => void;
};

export default function UserModals({
  user,
  editModal,
  setEditModal,
  handleUpdateUser,
  showModalBlock,
  setShowModalBlock,
  confirmBlock,
  showModalDelete,
  setShowModalDelete,
  confirmDelete,
}: TUserModalsProps) {
  return (
    <>
      {/* Edit Modal */}
      {user && (
        <ModalCustom
          title="Edit User"
          size="lg"
          open={editModal}
          onClose={() => setEditModal(false)}
          buttons={[
            {
              label: "Cancel",
              variant: "outline",
              color: "red",
              onClick: () => setEditModal(false),
              size: "sm",
            },
            {
              label: "Save",
              variant: "outline",
              color: "blue",
              size: "sm",
              onClick: handleUpdateUser,
              disabled: false,
            },
          ]}
        >
          <EditContainer userData={user} handleUpdate={() => {}} />
        </ModalCustom>
      )}

      {/* Block / Active Modal */}
      {showModalBlock && (
        <ModalCustom
          title={showModalBlock.title}
          description={showModalBlock.description}
          open={showModalBlock.status}
          onClose={() => setShowModalBlock(undefined)}
          buttons={[
            {
              label: "Cancel",
              variant: "outline",
              onClick: () => setShowModalBlock(undefined),
              size: "sm",
            },
            {
              label: "OK",
              variant: "outline",
              onClick: confirmBlock,
              color: "red",
              size: "sm",
            },
          ]}
        />
      )}

      {/* Delete Modal */}
      {showModalDelete && (
        <ModalCustom
          title={`Delete ${user?.fullname}?`}
          description={`Do you want to delete this user ${user?.fullname}?`}
          open={showModalDelete}
          onClose={() => setShowModalDelete(false)}
          buttons={[
            {
              label: "Cancel",
              variant: "outline",
              onClick: () => setShowModalDelete(false),
              size: "sm",
            },
            {
              label: "OK",
              variant: "outline",
              onClick: confirmDelete,
              color: "red",
              size: "sm",
            },
          ]}
        />
      )}
    </>
  );
}
