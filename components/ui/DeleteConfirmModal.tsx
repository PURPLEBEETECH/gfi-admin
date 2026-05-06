"use client";

import React from "react";
import Modal from "./Modal";
import { AlertTriangle, Trash2, Loader2 } from "lucide-react";

interface DeleteConfirmModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
  isLoading: boolean;
  itemName: string;
}

const DeleteConfirmModal: React.FC<DeleteConfirmModalProps> = ({
  isOpen,
  onClose,
  onConfirm,
  isLoading,
  itemName,
}) => {
  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Confirm Deletion" maxWidth="max-w-md">
      <div className="flex flex-col items-center text-center space-y-6">
        <div className="h-20 w-20 bg-red-50 rounded-full flex items-center justify-center text-red-500 animate-pulse">
          <AlertTriangle className="h-10 w-10" />
        </div>
        
        <div className="space-y-2">
          <h4 className="text-xl font-black text-gray-900 dark:text-white tracking-tight">Are you absolutely sure?</h4>
          <p className="text-sm font-medium text-gray-500 leading-relaxed">
            You are about to delete <span className="text-gray-900 dark:text-white font-black">"{itemName}"</span>. This action is permanent and cannot be undone.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-3 w-full pt-4">
          <button
            onClick={onClose}
            className="px-6 py-3 bg-gray-100 text-gray-600 rounded-xl font-black text-xs uppercase tracking-widest hover:bg-gray-200 transition-all"
          >
            No, Cancel
          </button>
          <button
            onClick={onConfirm}
            disabled={isLoading}
            className="px-6 py-3 bg-red-500 text-white rounded-xl font-black text-xs uppercase tracking-widest hover:bg-red-600 shadow-lg shadow-red-200 transition-all flex items-center justify-center gap-2 disabled:opacity-50"
          >
            {isLoading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Trash2 className="h-4 w-4" />}
            {isLoading ? "Deleting..." : "Yes, Delete"}
          </button>
        </div>
      </div>
    </Modal>
  );
};

export default DeleteConfirmModal;
