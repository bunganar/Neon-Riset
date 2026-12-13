import React from "react";
import { Ep001Scenes } from "./ep001/scenes";
import { Ep002Scenes } from "./ep002/scenes";
import { Ep003Scenes } from "./ep003/scenes";
import { Ep004Scenes } from "./ep004/scenes";
import { Ep005Scenes } from "./ep005/scenes";
import { Ep006Scenes } from "./ep006/scenes";
import { Ep007Scenes } from "./ep007/scenes";
import { Ep008Scenes } from "./ep008/scenes";
import { Ep009Scenes } from "./ep009/scenes";
import { Ep010Scenes } from "./ep010/scenes";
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
      <Ep006Scenes />
      <Ep007Scenes />
      <Ep008Scenes />
      <Ep009Scenes />
      <Ep010Scenes />
      <TemplateDemos />
      <ModelCompare />
    </>
  );
};
