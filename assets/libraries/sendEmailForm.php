<?php
  use PHPMailer\PHPMailer\PHPMailer;
  use PHPMailer\PHPMailer\Exception;

  require '../PHPMailer/src/Exception.php';
  require '../PHPMailer/src/PHPMailer.php';
  require '../PHPMailer/src/SMTP.php';


  // Configure JSON Response
  $response = [
    'top_err' => '',
    'top_success' => '',
    'top_reset' => '',

    'firstName_err' => '',
    'lastName_err' => '',
    'email_err' => '',
    'company_err' => '',
    'services_err' => '',
    'message_err' => ''
  ];



  $mail = new PHPMailer();

  try {
    $mail->isSMTP();                                            
    $mail->Host       = $_SERVER['HTTP_PHP_MAILER_HOST'];
    $mail->SMTPAuth   = true;                                   
    $mail->Port       = $_SERVER['HTTP_PHP_MAILER_PORT'];
    $mail->Username   = $_SERVER['HTTP_PHP_MAILER_USERNAME'];
    $mail->Password   = $_SERVER['HTTP_PHP_MAILER_PASSWORD'];


  } catch (Exception $e) {
    $response['top_err'] = 'Sorry, there was a problen sending your email.';
    exit(json_encode($response));
  }


  $contentType = isset($_SERVER['CONTENT_TYPE']) ? trim($_SERVER['CONTENT_TYPE']) : '';

  if($contentType == 'application/json') {
    $content = trim(file_get_contents(('php://input')));

    // Convert content into PHP Array
    $decoded = json_decode($content, true);

    if(is_array($decoded)) {

      // For testing
      // exit(json_encode($decoded));

      // Sanitize Input Data
      foreach($decoded as $name => $value) {
        $decoded[$name] = trim(filter_var($value, FILTER_SANITIZE_STRING));
      }

      // Error Checking
      if(empty($decoded['email'])) {
        $response['email_err'] = 'Required';
      } else if(!filter_var($decoded['email'], FILTER_VALIDATE_EMAIL)) {
        $response['email_err'] = 'Invalid email address';
      } 
      
      if(empty($decoded['first_name'])) {
        $response['firstName_err'] = 'Required';
      } 

      if(empty($decoded['last_name'])) {
        $response['lastName_err'] = 'Required';
      } 

      if(empty($decoded['company_name'])) {
        $response['company_err'] = 'Required';
      } 

      if(empty($decoded['services'])) {
        $response['services_err'] = 'Required';
      } 

      if(empty($decoded['message'])) {
        $response['message_err'] = 'Required';
      }


      foreach($response as $type => $message) {
        if(!empty($response[$type])) {
          exit(json_encode($response));
        }
      }

      try {
        $mail->setFrom('form.cleardigits@gmail.com'); // Sent By
        $mail->Subject = 'Re: CLEAR DIGITS - Contact Form | Message from: ' . ucfirst($decoded['first_name']);
        $mail->isHTML(true);
        $mail->Body = 
              '<p>' .
                '<b>Source</b>: CLEAR DIGITS<br><br>' .
                '<b>Full Name</b>: ' . ucfirst($decoded['first_name']) . ' ' . ucfirst($decoded['last_name']) . '<br>' . 
                '<b>Email</b>: ' . strtolower($decoded['email']) . '<br>' . 
                '<b>Company</b>: ' . ucfirst($decoded['company_name']) . '<br>' . 
                '<b>Services</b>: ' . ucfirst($decoded['services']) . '<br><br>' . 
                '<b>Message</b>: ' . ucfirst($decoded['message']) . '<br>' . 
              '</p>';
        $mail->addAddress('form.cleardigits@gmail.com'); // Sent To
        $mail->send();
      } catch(Exception $e) {
        $response['top_err'] = 'Sorry, there was a problen sending your email.';
        $response['top_reset'] = 'Reset form';
        exit(json_encode($response));
      }

      // SUCEESS Response
      $response['top_success'] = "Email has been sent! <br> We'll get back to you as soon as possible.";
      $response['top_reset'] = 'Reset form';
      exit(json_encode($response));
    }
  }

  $response['top_err'] = 'Sorry, there was a problen sending your email.';
  $response['top_reset'] = 'Reset form';
  exit(json_encode($response));
?>