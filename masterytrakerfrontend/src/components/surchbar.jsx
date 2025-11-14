import * as React from 'react';
import '../style/Surchtextbox.css';
import { TextBox } from '@progress/kendo-react-inputs';

const Surchtextbox = ({ nameValue, onNameChange, tagValue, onTagChange }) => {
  return (
    <div className="surchtextbox-wrapper">
      <div className="surchtextbox-row">
        <TextBox
          fillMode="flat"
          style={{ width: 300 }}
          placeholder="Name"
          value={nameValue}
          onChange={(e) => onNameChange(e.target.value)}
        />
        <TextBox
          fillMode="flat"
          style={{ width: 120 }}
          maxLength={4}
          placeholder="TagLine"
          value={tagValue}
          onChange={(e) => onTagChange(e.target.value)}
        />
      </div>
    </div>
  );
};

export default Surchtextbox;
