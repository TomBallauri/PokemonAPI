import React from 'react';
import Dialog from '@mui/material/Dialog';
import DialogTitle from '@mui/material/DialogTitle';
import DialogContent from '@mui/material/DialogContent';
import DialogActions from '@mui/material/DialogActions';
import Button from '@mui/material/Button';
import '../styles/MovesPopUp.css';

interface MovesPopUpProps {
  isOpen: boolean;
  moves: string[];
  onClose: () => void;
}

export const MovesPopUp: React.FC<MovesPopUpProps> = ({ isOpen, moves, onClose }) => {
  return (
    <Dialog open={isOpen} onClose={onClose} className="moves-box">
      <DialogTitle>Moves</DialogTitle>
      <DialogContent>
        <div className="moves-list">
          {moves.map((move) => (
            <div key={move} className="move-item">
              {move}
            </div>
          ))}
        </div>
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose} variant="contained" color="primary">Fermer</Button>
      </DialogActions>
    </Dialog>
  );
};
