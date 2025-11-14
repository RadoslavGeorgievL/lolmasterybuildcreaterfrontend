import * as React from 'react';
import { Button } from '@progress/kendo-react-buttons';

const SurchButton = ({ isDisabled, onClick }) => {
  return (
    <div className="surch-button-wrapper">
      <Button
      className=" btn-primary btn btn-lg "
        onClick={onClick}
      >
        Search
      </Button>
    </div>
  );
};

export default SurchButton;
