import { render } from '@testing-library/react';

import LinkOrganizationRepoSharedUi from './shared-ui';

describe('LinkOrganizationRepoSharedUi', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<LinkOrganizationRepoSharedUi />);
    expect(baseElement).toBeTruthy();
  });
});
