// Below are built-in components that are available in the app, it's recommended to keep them as is

import { BYOCServerWrapper, NextjsContentSdkComponent, FEaaSServerWrapper } from '@sitecore-content-sdk/nextjs';
import { Form } from '@sitecore-content-sdk/nextjs';

// end of built-in components
import * as MainContent from 'src/components/MainContent';
import * as Button from 'src/components/Button';
import * as RichText from 'src/components/rich-text/RichText';
import * as Image from 'src/components/image/Image';
import * as Container from 'src/components/container/Container';

export const componentMap = new Map<string, NextjsContentSdkComponent>([
  ['BYOCWrapper', BYOCServerWrapper],
  ['FEaaSWrapper', FEaaSServerWrapper],
  ['Form', { ...Form, componentType: 'client' }],
  ['MainContent', { ...MainContent }],
  ['Button', { ...Button }],
  ['RichText', { ...RichText }],
  ['Image', { ...Image }],
  ['Container', { ...Container }],
]);

export default componentMap;
