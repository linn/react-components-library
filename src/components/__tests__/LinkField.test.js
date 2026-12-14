import '@testing-library/jest-dom';
import { screen } from '@testing-library/react';
import render from '../../test-utils';
import LinkField from '../LinkField';

describe('When displaying link', () => {
    test('should show value', () => {
        render(
            <LinkField to="/to" value="Link Value" label="Label1" />
        );

        expect(screen.getByText('Link Value')).toBeInTheDocument();
        expect(screen.getByText('Label1')).toBeInTheDocument();
    });

    test('should link correctly', () => {
        render(
            <LinkField to="/to" value="Link Value" label="Label1" />
        );

        expect(screen.getByText('Link Value')).toHaveAttribute('href', '/to');
    });

    test('should keep long text on one line', () => {
        render(<LinkField to="/to" value="A long link value that would wrap" />);

        expect(screen.getByText('A long link value that would wrap')).toHaveStyle({
            whiteSpace: 'nowrap',
            overflow: 'hidden',
            textOverflow: 'ellipsis'
        });
    });

    test('should keep long disabled text on one line', () => {
        render(<LinkField to="/to" value="A long disabled value" disabled />);

        expect(screen.getByText('A long disabled value')).toHaveStyle({
            whiteSpace: 'nowrap',
            textOverflow: 'ellipsis'
        });
    });
});
