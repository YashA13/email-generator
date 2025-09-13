import { useState } from 'react'
import './App.css'
import { 
  TextField, 
  Typography, 
  Container, 
  Box, 
  FormControl, 
  InputLabel, 
  MenuItem, 
  Select, 
  CircularProgress, 
  Button 
} from '@mui/material';
import axios from 'axios';

function App() {
  const [emailcontent, setEmailContent] = useState('');
  const [tone, setTone] = useState('');
  const [Reply, setReply] = useState('');
  const [load, setLoad] = useState(false);
  const [err, setErr] = useState('');

  async function handlesubmit() {
    // TODO: Implement submit logic
    setLoad(true);

    setErr('');

    try{
      console.log(emailcontent)
      const response = await axios.post('http://localhost:8080/api/email/generate', {
        emailContent:emailcontent,
        tone
    });
    setReply(typeof response.data === 'string' ? response.data : JSON.stringify(response.data));
    }catch (error){
      setErr('Failed to generate reply. Please try again')
      console.error(error);
    } finally{
      setLoad(false)
    }
  };

  return (
    <Container maxWidth="md" className="app-container">
      <Typography variant='h3' component='h1' className="app-title">
        Email Reply Generator
      </Typography>

      <Box className="form-container">
        <TextField
          fullWidth
          multiline
          rows={6}
          variant='outlined'
          label='Original Email Content'
          value={emailcontent || ''}
          onChange={(e) => setEmailContent(e.target.value)}
          className="text-field"
        />
        <FormControl className="tone-select">
          <InputLabel>Tone (optional)</InputLabel>
          <Select
            value={tone}
            onChange={(e) => setTone(e.target.value)}
            className="text-field"
          >
            <MenuItem value="">None</MenuItem>
            <MenuItem value="professional">Professional</MenuItem>
            <MenuItem value="friendly">Friendly</MenuItem>
            <MenuItem value="formal">Formal</MenuItem>
            <MenuItem value="casual">Casual</MenuItem>
          </Select>
        </FormControl>
        <Button 
          variant="contained" 
          onClick={handlesubmit}
          disabled={!emailcontent|| load}
          fullWidth
          className="generate-button"
        >
          {load ? <CircularProgress size={24} color="inherit" /> : "Generate Reply"}
        </Button>
      </Box>
      {err && (
        <Typography className="error-message">
          {err}
        </Typography>
      )}

      {Reply && (
        <Box className="generated-reply">
          <Typography variant='h6' gutterBottom>
            Generated Reply
          </Typography>
          <TextField 
            fullWidth 
            multiline 
            rows={6} 
            variant='outlined' 
            value={Reply || ''} 
            inputProps={{ readOnly: true }} 
            className="text-field"
          />
          <Button 
            variant="outlined" 
            className="copy-button"
            onClick={() => navigator.clipboard.writeText(Reply)}>
            Copy to Clipboard
          </Button>
        </Box>
      )}
    </Container>
  );
}

export default App
