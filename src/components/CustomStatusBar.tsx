import React from "react";
import { StatusBar } from "react-native";

type Props = {
  backgroundColor: string;
  barStyle: "dark-content" | "light-content";
};

const CustomStatusBar: React.FC<Props> = (props) => {
  return (
    <>
      <StatusBar
        animated={true}
        backgroundColor={props.backgroundColor}
        barStyle={props.barStyle}
      />
    </>
  );
};

export default CustomStatusBar;
