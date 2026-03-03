import React from 'react'

const CustomModal = ({show,handleClose,title,children,onSave,readOnly})=>{
  if(!show) return null;
  return (
    <div className='modal fade show' style={{display:"block",backgroundColor:"rgba(0,0,0,0.5)"}} tabIndex={-1}>
      <div className='modal-dialog model-dialog-centered'>
        <div className='modal-content'>
          <div className='modal-header'>
            <h5 className='modal-title'>{title}</h5>
            <button type='button' className='btn-close' onClick={handleClose}></button>
          </div>
          <div className='modal-body'>
            {children}
          </div>
          {
            !readOnly && (
              <div className='modal-footer'>
                <button type='button' className='btn btn-secondary' onClick={handleClose}>
                  Close
                </button>
                <button type='button' className='btn btn-primary' onClick={onSave}>
                  Save
                </button>
              </div>  
            )
          }
          {
            readOnly && (
            <div className='modal-footer'>
              <button type='button' className='btn btn-secondary' onClick={handleClose}>Close</button>
            </div>
            )
          }
        </div>
      </div>
    </div>
  )
}

export default CustomModal