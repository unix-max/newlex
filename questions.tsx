//import React from "react";
import { type Option } from "../types";
import { $getNodeByKey, type NodeKey } from "lexical";
import {
  Box,
  Button,
  Flex,
  IconButton,
  Input,
  RadioGroup,
} from "@chakra-ui/react";
import { X } from "react-bootstrap-icons";
import { $isTestReactNode, TestReactNode } from "../nodes/TestReactNode";
import { useLexicalComposerContext } from "@lexical/react/LexicalComposerContext";

const QuestionOption = ({
  option,
  index,
  updateNode,
}: {
  option: Option;
  index: number;
  options: Option[];
  updateNode: (cb: (node: TestReactNode) => void) => void;
}) => {
  return (
    <Flex alignItems={"center"} gap={2}>
      <RadioGroup.Root value={option.id} />
      <Input
        fontSize="sm"
        value={option.text}
        height="30px"
        placeholder={`Option ${index + 1}`}
        onChange={(e) =>
          updateNode((node) => node.setOptionText(option, e.target.value))
        }
      />
      <IconButton
        aria-label="Remove Option"
      
        colorScheme="red"
        size="sm"
        onClick={() => updateNode((node) => node.deleteOption(option))}
      ><X /></IconButton>
    </Flex>
  );
};

export function Question({
  question,
  options,
  answer,
  nodeKey,
}: {
  question: string;
  options: Option[];
  answer: string | undefined;
  nodeKey: NodeKey;
}) {
  const [editor] = useLexicalComposerContext();

  const updateNode = (cb: (node: TestReactNode) => void): void => {
    editor.update(() => {
      const node = $getNodeByKey(nodeKey);
      if ($isTestReactNode(node)) {
        cb(node);
      }
    });
  };

  return (
    <Box
      width="260px"
      mt={4}
      p={3}
      border="2px solid #3b3bee"
      borderRadius="lg"
      pos="relative"
      role="group"
    >
      <IconButton
        aria-label="Remove Question"
        pos="absolute"
        top={-2}
        right={-2}
        
        size="xs"
        zIndex={1}
        display="none"
        _groupHover={{ display: "flex" }}
        onClick={() => {
          updateNode((node) => node.remove());
        }}
      ><X /></IconButton>
      <Input
        value={question}
        placeholder="Question"
        onChange={(e) => {
          updateNode((node) => node.setQuestionText(e.target.value));
        }}
      />
      <RadioGroup.Root
        value={answer}

        onValueChange={(val) => {
          updateNode((node) => node.setQuestionAnswer(val.value ? val.value: ''));
        }}
      >
        <Flex flexDir={"column"} gap={1} mt={2}>
          {options.map((option, index) => (
            <RadioGroup.Item key={option.id} value={option.id}>
                    <RadioGroup.ItemHiddenInput />
                    <RadioGroup.ItemIndicator />
                    <RadioGroup.ItemText>
            <QuestionOption
                key={index}
              option={option}
              index={index}
              options={options}
              updateNode={updateNode}
            /></RadioGroup.ItemText>
            </RadioGroup.Item>
          ))}
        </Flex>
      </RadioGroup.Root>
      <Button
        size="xs"
        mt={2}
        onClick={() => updateNode((node) => node.addOption())}
      >
        Add Option
      </Button>
    </Box>
  );
}