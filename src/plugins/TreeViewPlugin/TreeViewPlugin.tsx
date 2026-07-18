/**
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 *
 */

import type {JSX} from 'react';

import {useLexicalComposerContext} from '@lexical/react/LexicalComposerContext';
import {TreeView} from '@lexical/react/LexicalTreeView';
import styles from './TreeViewPlugin.module.css'

export default function TreeViewPlugin(): JSX.Element {
  const [editor] = useLexicalComposerContext();
  return (
    <TreeView
      viewClassName={styles.tree_view_output}
      treeTypeButtonClassName={styles.treetype_button}
      timeTravelPanelClassName={styles.timetravel_panel}
      timeTravelButtonClassName={styles.timetravel_button}
      timeTravelPanelSliderClassName={styles.timetravel_panel_slider}
      timeTravelPanelButtonClassName={styles.timetravel_panel_button}
      editor={editor}
    />

  );
}
