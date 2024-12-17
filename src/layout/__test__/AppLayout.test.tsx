import { screen } from '@testing-library/react';

// import { silenceConsole, testRender } from '../../__test__/testUtils';

describe('Test AppLayout', () => {
    test('Application layout is rendered', async () => {
        // silenceConsole();
        // testRender(<div></div>);
        expect(await screen.findByTestId('app-layout')).toBeInTheDocument();
    });
});
