import React from "react";
import { Ep001Scenes } from "./ep001/scenes";
import { Ep002Scenes } from "./ep002/scenes";
import { Ep003Scenes } from "./ep003/scenes";
import { Ep004Scenes } from "./ep004/scenes";
import { Ep005Scenes } from "./ep005/scenes";
import { TemplateDemos } from "./templates/demos";
import { ModelCompare } from "./tests/ModelCompare";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Ep001Scenes />
      <Ep002Scenes />
      <Ep003Scenes />
      <Ep004Scenes />
      <Ep005Scenes />
      <TemplateDemos />
      <ModelCompare />
    </>
  );
};
