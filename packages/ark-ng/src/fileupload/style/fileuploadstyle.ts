import { Injectable } from '@angular/core';
import { style } from './fileupload.css';
import { BaseStyle } from 'ark-ng/base';

const classes = {
    root: ({ instance }) => `ark-fileupload ark-fileupload-${instance.mode} ark-component`,
    header: 'ark-fileupload-header',
    pcChooseButton: 'ark-fileupload-choose-button',
    pcUploadButton: 'ark-fileupload-upload-button',
    pcCancelButton: 'ark-fileupload-cancel-button',
    content: 'ark-fileupload-content',
    fileList: 'ark-fileupload-file-list',
    file: 'ark-fileupload-file',
    fileThumbnail: 'ark-fileupload-file-thumbnail',
    fileInfo: 'ark-fileupload-file-info',
    fileName: 'ark-fileupload-file-name',
    fileSize: 'ark-fileupload-file-size',
    pcFileBadge: 'ark-fileupload-file-badge',
    fileActions: 'ark-fileupload-file-actions',
    pcFileRemoveButton: 'ark-fileupload-file-remove-button',
    basicContent: 'ark-fileupload-basic-content'
};

@Injectable()
export class FileUploadStyle extends BaseStyle {
    name = 'fileupload';

    style = style;

    classes = classes;
}

/**
 *
 * FileUpload is an advanced uploader with dragdrop support, multi file uploads, auto uploading, progress tracking and validations.
 *
 * [Live Demo](https://www.primeng.org/fileupload/)
 *
 * @module fileuploadstyle
 *
 */

export enum FileUploadClasses {
    /**
     * Class name of the root element
     */
    root = 'ark-fileupload',
    /**
     * Class name of the header element
     */
    header = 'ark-fileupload-header',
    /**
     * Class name of the choose button element
     */
    pcChooseButton = 'ark-fileupload-choose-button',
    /**
     * Class name of the upload button element
     */
    pcUploadButton = 'ark-fileupload-upload-button',
    /**
     * Class name of the cancel button element
     */
    pcCancelButton = 'ark-fileupload-cancel-button',
    /**
     * Class name of the content element
     */
    content = 'ark-fileupload-content',
    /**
     * Class name of the file list element
     */
    fileList = 'ark-fileupload-file-list',
    /**
     * Class name of the file element
     */
    file = 'ark-fileupload-file',
    /**
     * Class name of the file thumbnail element
     */
    fileThumbnail = 'ark-fileupload-file-thumbnail',
    /**
     * Class name of the file info element
     */
    fileInfo = 'ark-fileupload-file-info',
    /**
     * Class name of the file name element
     */
    fileName = 'ark-fileupload-file-name',
    /**
     * Class name of the file size element
     */
    fileSize = 'ark-fileupload-file-size',
    /**
     * Class name of the file badge element
     */
    pcFileBadge = 'ark-fileupload-file-badge',
    /**
     * Class name of the file actions element
     */
    fileActions = 'ark-fileupload-file-actions',
    /**
     * Class name of the file remove button element
     */
    pcFileRemoveButton = 'ark-fileupload-file-remove-button',
    /**
     * Class name of the content in basic mode
     */
    basicContent = 'ark-fileupload-basic-content'
}

export interface FileUploadStyle extends BaseStyle {}
