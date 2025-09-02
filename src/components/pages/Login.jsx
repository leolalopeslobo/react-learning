import { useForm } from "react-hook-form";
import { Container, Row, Col, Form, Button, Alert, Card, Spinner } from 'react-bootstrap';
import fetchAPI from "../../utilities/fetchAPI";
import { useState } from "react";
import { useNavigate } from 'react-router-dom';


const Login = () => {
  const [showOtpForm, setShowOtpForm] = useState(false);
  const [emailState, setEmailState] = useState('');
  const [serverMessage, setServerMessage] = useState('');
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm();

  const onLoginSubmit = async (data) => {
    const { email, password } = data;
    setServerMessage('');
    setEmailState(email); 

    try {
      const response = await fetchAPI({
        method: 'POST',
        url: 'auth/login',
        data: { email, password },
      });

     if (response?.status === 200) {
        setServerMessage('OTP sent to your email.');
        setShowOtpForm(true);
        reset({ otp: '' }); // Clear previous form state and prepare OTP input

      } else {
        setServerMessage(response?.data?.message || 'Login failed');
      }
    } catch (err) {
      console.error(err);
      setServerMessage('Something went wrong. Please try again.');
    }
  };

  const onOtpSubmit = async ({ otp }) => {
    setServerMessage('');

    try {
      const response = await fetchAPI({
        method: 'POST',
        url: 'auth/verify-otp',
        data: { email: emailState, otp },
      });

      if (response?.status==200) {
        setServerMessage('OTP verified. Login successful!');
        
      sessionStorage.setItem('user', JSON.stringify(response.data.user));

        setTimeout(() => {
            navigate('/dashboard');
          }, 1000); // optional: small delay for user to see the message
      } else {
        setServerMessage(response?.data?.message || 'OTP verification failed');
      }
    } catch (err) {
      console.error(err);
      setServerMessage('OTP verification error');
    }
  };

  return (
    <Container className="d-flex justify-content-center align-items-center min-vh-100">
      <Row className="justify-content-center">
        <Col xs={12} md={12}>
          <Card className="p-4 shadow border-0 rounded-4">
            <h3 className="text-center mb-4">Login to Your Account</h3>

            {serverMessage && (
              <Alert variant={serverMessage.includes('successful') ? 'success' : 'danger'}>
                {serverMessage}
              </Alert>
            )}

            {!showOtpForm ? (
              <Form onSubmit={handleSubmit(onLoginSubmit)}>
                <Form.Group className="mb-3" controlId="email">
                  <Form.Label>Email</Form.Label>
                  <Form.Control
                    type="email"
                    placeholder="Enter email"
                    {...register('email', { required: 'Email is required' })}
                    isInvalid={!!errors.email}
                  />
                  <Form.Control.Feedback type="invalid">
                    {errors.email?.message}
                  </Form.Control.Feedback>
                </Form.Group>

                <Form.Group className="mb-3" controlId="password">
                  <Form.Label>Password</Form.Label>
                  <Form.Control
                    type="password"
                    placeholder="Password"
                    {...register('password', { required: 'Password is required' })}
                    isInvalid={!!errors.password}
                  />
                  <Form.Control.Feedback type="invalid">
                    {errors.password?.message}
                  </Form.Control.Feedback>
                </Form.Group>

                <Button type="submit" className="w-100" disabled={isSubmitting}>
                  {isSubmitting ? 'Logging in...' : 'Login'}
                </Button>
              </Form>
            ) : (
              <Form onSubmit={handleSubmit(onOtpSubmit)}>
                <Form.Group className="mb-3" controlId="otp">
                  <Form.Label>Enter OTP</Form.Label>
                  <Form.Control
                    type="text"
                    placeholder="OTP"
                    {...register('otp', { required: 'OTP is required' })}
                    isInvalid={!!errors.otp}
                  />
                  <Form.Control.Feedback type="invalid">
                    {errors.otp?.message}
                  </Form.Control.Feedback>
                </Form.Group>

                <Button type="submit" className="w-100" disabled={isSubmitting}>
                  {isSubmitting ? 'Verifying...' : 'Verify OTP'}
                </Button>
              </Form>
            )}
          </Card>
        </Col>
      </Row>
    </Container>
  );
};

export default Login;
