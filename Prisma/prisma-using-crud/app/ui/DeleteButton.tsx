"use client";

type DeleteButtonProps = {
  deleteId: number;
  deleteMethod: (id: number) => Promise<void> | void;
  className?: string;
};

export default function DeleteButton({ deleteId, deleteMethod, className }: DeleteButtonProps) {
  return (
    <button
      type="button"
      className={className}
      onClick={() => {
        deleteMethod(deleteId);
      }}
    >
      Delete
    </button>
  );
}