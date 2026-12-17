import React, {useEffect, useState} from 'react';
import {
    initializeBlock,
    Box,
    Button,
    FieldPickerSynced,
    FormField,
    Heading,
    Input,
    Link,
    TablePickerSynced,
    Text,
    useBase,
    useGlobalConfig,
    useSettingsButton,
} from '@airtable/blocks/ui';
import {FieldType} from '@airtable/blocks/models';
import {buildRequestFields, normalizeFormUrl} from './lib.mjs';
import './style.css';

const TEXT_FIELD_TYPES = [
    FieldType.SINGLE_LINE_TEXT,
    FieldType.MULTILINE_TEXT,
    FieldType.URL,
];

function RewuuFeedbackForms() {
    const base = useBase();
    const globalConfig = useGlobalConfig();
    const [isShowingSettings, setIsShowingSettings] = useState(false);

    useSettingsButton(function () {
        setIsShowingSettings(value => !value);
    });

    const savedUrl = globalConfig.get('formUrl') || '';
    const tableId = globalConfig.get('requestsTableId');
    const table = tableId ? base.getTableByIdIfExists(tableId) : null;
    const linkFieldId = globalConfig.get('linkFieldId');

    const [draftUrl, setDraftUrl] = useState(savedUrl);
    const [message, setMessage] = useState('');
    const [isBusy, setIsBusy] = useState(false);

    useEffect(function () {
        setDraftUrl(savedUrl);
    }, [savedUrl]);

    const canSetConfig = globalConfig.hasPermissionToSet('formUrl');

    async function saveLink() {
        const result = normalizeFormUrl(draftUrl);
        if (!result.ok) {
            setMessage(result.error);
            return;
        }
        try {
            await globalConfig.setAsync('formUrl', result.url);
            setMessage('Link saved');
        } catch (error) {
            setMessage('Could not save the link in this view.');
        }
    }

    async function copyLink() {
        if (!savedUrl) {
            setMessage('Save a link first.');
            return;
        }
        try {
            await navigator.clipboard.writeText(savedUrl);
            setMessage('Link copied');
        } catch (error) {
            setMessage('Select the link and copy it manually.');
        }
    }

    async function logRequest() {
        if (!table || !linkFieldId) {
            setMessage('Choose a table and a field in settings first.');
            return;
        }
        const fields = buildRequestFields(linkFieldId, savedUrl);
        if (!fields) {
            setMessage('Save a link first.');
            return;
        }
        const permission = table.checkPermissionsForCreateRecord(fields);
        if (!permission.hasPermission) {
            setMessage(
                permission.reasonDisplayString || 'You do not have permission to add a record to this table.'
            );
            return;
        }
        setIsBusy(true);
        try {
            await table.createRecordAsync(fields);
            setMessage('Feedback request logged');
        } catch (error) {
            setMessage(error && error.message ? error.message : 'Could not log the request.');
        }
        setIsBusy(false);
    }

    if (isShowingSettings) {
        return (
            <Box padding={3} className="rewuu-panel">
                <Heading size="small" marginBottom={1}>
                    Rewuu Feedback Forms
                </Heading>
                <Text textColor="dark" marginBottom={2}>
                    Configure your feedback form link and where feedback requests are logged.
                </Text>

                <FormField
                    label="Feedback form link"
                    description="Paste your Rewuu feedback form link (https://...)"
                >
                    <Input
                        value={draftUrl}
                        onChange={event => setDraftUrl(event.target.value)}
                        placeholder="https://rewuu.com"
                        disabled={!canSetConfig}
                    />
                </FormField>
                <Box marginBottom={3}>
                    <Button onClick={saveLink} disabled={!canSetConfig}>
                        Save link
                    </Button>
                </Box>

                <FormField label="Choose a table for feedback requests">
                    <TablePickerSynced
                        globalConfigKey="requestsTableId"
                        shouldAllowPickingNone={true}
                    />
                </FormField>

                <FormField label="Choose a text field for the form link">
                    {table ? (
                        <FieldPickerSynced
                            table={table}
                            globalConfigKey="linkFieldId"
                            allowedTypes={TEXT_FIELD_TYPES}
                            shouldAllowPickingNone={true}
                        />
                    ) : (
                        <Text textColor="dark">Choose a table first</Text>
                    )}
                </FormField>

                {message ? (
                    <Text marginBottom={2} role="status">
                        {message}
                    </Text>
                ) : null}

                <Button
                    variant="secondary"
                    onClick={() => setIsShowingSettings(false)}
                    icon="chevronLeft"
                >
                    Back
                </Button>
            </Box>
        );
    }

    return (
        <Box padding={3} className="rewuu-panel">
            <Heading size="small" marginBottom={1}>
                Rewuu Feedback Forms
            </Heading>
            <Text textColor="dark" marginBottom={3}>
                Share your feedback form link from Airtable
            </Text>

            {savedUrl ? (
                <Box marginBottom={2}>
                    <Input
                        readOnly
                        value={savedUrl}
                        aria-label="Feedback form link"
                        onFocus={event => event.target.select()}
                    />
                </Box>
            ) : (
                <Text textColor="dark" marginBottom={2}>
                    Add your Rewuu feedback form link in settings to get started.
                </Text>
            )}

            <Box display="flex" marginBottom={2}>
                <Button onClick={copyLink} disabled={!savedUrl} marginRight={1}>
                    Copy link
                </Button>
                {savedUrl ? (
                    <Link href={savedUrl} target="_blank" marginRight={1}>
                        Open form
                    </Link>
                ) : null}
                <Link href="https://rewuu.com" target="_blank">
                    Open Rewuu
                </Link>
            </Box>

            <Box marginBottom={2}>
                <Button
                    onClick={logRequest}
                    disabled={isBusy || !savedUrl || !table || !linkFieldId}
                >
                    Log feedback request
                </Button>
            </Box>

            {message ? (
                <Text marginBottom={2} role="status">
                    {message}
                </Text>
            ) : null}

            <Box display="flex" marginBottom={2}>
                <Button
                    size="small"
                    variant="secondary"
                    icon="settings"
                    onClick={() => setIsShowingSettings(true)}
                >
                    Settings
                </Button>
            </Box>

            <Text size="xsmall" textColor="dark" marginBottom={0}>
                Free to install and use. Rewuu Feedback Forms is not affiliated with or endorsed by Airtable.
            </Text>
            <Text size="xsmall" textColor="dark">
                <Link href="https://rewuu.com/privacy" target="_blank" size="xsmall">
                    Privacy
                </Link>
                {' · '}
                <Link href="https://rewuu.com/terms" target="_blank" size="xsmall">
                    Terms
                </Link>
                {' · '}
                <Link href="https://rewuu.com" target="_blank" size="xsmall">
                    https://rewuu.com
                </Link>
            </Text>
        </Box>
    );
}

initializeBlock(() => <RewuuFeedbackForms />);
