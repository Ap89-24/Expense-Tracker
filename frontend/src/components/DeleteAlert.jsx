import React from 'react'

const DeleteAlert = ({content , onDelete , onClose}) => {
  return (
    <div>
      <p className="text-sm text-slate-300">{content}</p>

      <div className="flex justify-end gap-3 mt-6">
        <button
          type="button"
          className="px-4 py-2 text-sm font-bold text-slate-400 hover:text-slate-200 bg-white/5 hover:bg-white/10 border border-white/5 rounded-xl transition-all cursor-pointer"
          onClick={onClose}
        >
          Cancel
        </button>
        <button
          type="button"
          className="px-4 py-2 text-sm font-bold text-rose-400 hover:text-white bg-rose-500/10 hover:bg-rose-500 border border-rose-500/30 rounded-xl transition-all cursor-pointer shadow-md shadow-rose-500/5"
          onClick={onDelete}
        >
          Delete
        </button>
      </div>
    </div>
  )
}

export default DeleteAlert
