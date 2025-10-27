import React from 'react';

import { Wrapper } from './style.js';

type Props = {
  children?: React.ReactNode;
};

const PageWrapper = ({ children }: Props) => {
  return <Wrapper>{children}</Wrapper>;
};

export default PageWrapper;
