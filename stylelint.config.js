export default {
  extends: 'stylelint-config-standard',
  rules: {
    // block, block__element, block--modifier
    'selector-class-pattern': [
      '^[a-z]+(-[a-z]+)*(__[a-z]+(-[a-z]+)*)?(--[a-z]+(-[a-z]+)*)?$',
      { message: 'Name classes like block, block__element or block--modifier' },
    ],
  },
};
