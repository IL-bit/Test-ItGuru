import React from 'react';
import Form from '../../features/auth/ui/form';

const LoginPage: React.FC = () => {
  return (
    <div className="container">
      <div className="row justify-content-center h-100">
        <div className="col-xxl-5 col-xl-6 col-lg-7 col-md-9 col-sm-12 col-12">
          <Form />
        </div>
      </div>
    </div>
  )
}

export default LoginPage;