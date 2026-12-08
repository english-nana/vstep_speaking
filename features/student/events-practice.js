// ============================================================================
// STUDENT APP — PRACTICE ROOM, TTS & VOCABULARY MODAL EVENT HANDLERS
// ============================================================================

(function () {
  const SA = window.StudentApp;
  const { CLOUD, session, state, syncSidebarAccordionForPart } = SA;
  const { speakEnglishText, stopSpeakingTts } = window.AppUtils.tts;
  const { getFilteredVocabItems, renderVocabListInnerHtml } = SA.ui;

  function bindPracticeAndModalEvents() {
    if (state.view === "practice") {
      const topic = SA.getCurrentTopic();
      const question = SA.getCurrentQuestion();
      const qData = SA.getQuestionData(question.id);
      const levelData = question.levels[state.selectedLevel] || question.levels.b1;

      const ideaInput = document.getElementById("idea-note-input");
      if (ideaInput) {
        ideaInput.oninput = e => {
          qData.ideaNote = e.target.value;
          SA.scheduleSaveIdeaNote(question.id, qData.ideaNote);
        };
        ideaInput.onblur = e => {
          qData.ideaNote = e.target.value;
          SA.saveIdeaNoteImmediate(question.id, qData.ideaNote);
        };
      }

      document.querySelectorAll("[data-toggle-prompt-sent]").forEach(el => {
        el.onclick = () => {
          const sentKey = el.getAttribute("data-toggle-prompt-sent");
          if (!sentKey) return;
          const nextState = !state.revealedPromptSentences[sentKey];
          state.revealedPromptSentences[sentKey] = nextState;
          el.classList.toggle("revealed", nextState);
          const existingVi = el.querySelector(".p2-sent-vi");
          if (nextState) {
            if (!existingVi) {
              const idxPart = parseInt(sentKey.split("__").pop(), 10);
              const sentObj =
                Array.isArray(question.promptSentences) && !isNaN(idxPart)
                  ? question.promptSentences[idxPart]
                  : null;
              if (sentObj && sentObj.vi) {
                el.appendChild(document.createTextNode(" "));
                const span = document.createElement("span");
                span.className = "p2-sent-vi";
                span.textContent = sentObj.vi;
                el.appendChild(span);
              }
            }
          } else if (existingVi) {
            if (existingVi.previousSibling && existingVi.previousSibling.nodeType === 3) {
              existingVi.previousSibling.remove();
            }
            existingVi.remove();
          }
        };
      });

      document.querySelectorAll("[data-toggle-mm-node]").forEach(el => {
        el.onclick = () => {
          const nodeKey = el.getAttribute("data-toggle-mm-node");
          if (!nodeKey) return;
          const nextState = !state.revealedMindMapNodes[nodeKey];
          state.revealedMindMapNodes[nodeKey] = nextState;
          el.classList.toggle("revealed", nextState);
          const viText = el.getAttribute("data-mm-vi") || "";
          const isInlineStmt = el.classList.contains("p3-topic-stmt-btn") || el.classList.contains("p3-followup-item");
          const container = el.classList.contains("p3-followup-item") ? el.querySelector(".p3-fq-text") || el : el;
          const viSelector = isInlineStmt ? ".p3-intro-vi" : ".p3-mm-vi";
          const existingVi = container.querySelector(viSelector);
          if (nextState) {
            if (!existingVi && viText) {
              if (isInlineStmt) container.appendChild(document.createTextNode(" "));
              const span = document.createElement("span");
              span.className = isInlineStmt ? "p3-intro-vi" : "p3-mm-vi";
              span.textContent = isInlineStmt ? `— ${viText}` : viText;
              container.appendChild(span);
            }
          } else if (existingVi) {
            if (isInlineStmt && existingVi.previousSibling && existingVi.previousSibling.nodeType === 3) {
              existingVi.previousSibling.remove();
            }
            existingVi.remove();
          }
        };
      });

      const btnRec = document.getElementById("btn-record-toggle");
      if (btnRec) {
        btnRec.onclick = () => SA.startRecording(question.id);
      }

      document.querySelectorAll("[data-select-take]").forEach(radio => {
        radio.onchange = () => {
          const newTakeId = radio.getAttribute("data-select-take");
          qData.selectedTakeId = newTakeId;
          state.submitErrorMsg = "";
          document.querySelectorAll("[data-take-card]").forEach(card => {
            card.classList.toggle("selected-take", card.getAttribute("data-take-card") === newTakeId);
          });
          const submitBtn = document.getElementById("btn-submit-selected-take");
          if (submitBtn && !state.isSubmitting) {
            const attempts = qData.attempts || [];
            const selectedIdx = attempts.findIndex(a => a.id === newTakeId);
            const submittedIdx = qData.submittedTakeId
              ? attempts.findIndex(a => a.id === qData.submittedTakeId)
              : -1;
            const isCurrentSub = Boolean(qData.submittedTakeId && qData.submittedTakeId === newTakeId);
            submitBtn.classList.toggle("is-submitted", isCurrentSub);
            submitBtn.disabled = isCurrentSub;
            if (isCurrentSub) {
              submitBtn.innerHTML = `<span>✓ Đã nộp Bản ghi âm #${submittedIdx >= 0 ? submittedIdx + 1 : 1}</span>`;
            } else {
              submitBtn.innerHTML = `
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg>
                <span>Bấm để nộp bài (Bản ghi âm #${selectedIdx >= 0 ? selectedIdx + 1 : 1}) →</span>
              `;
            }
          }
        };
      });

      document.querySelectorAll("[data-delete-take]").forEach(btn => {
        btn.onclick = async () => {
          if (state.isSubmitting) return;
          const delId = btn.getAttribute("data-delete-take");
          const delObj = (qData.attempts || []).find(a => a.id === delId);
          if (delObj) {
            delObj._deleted = true;
            SA.revokeTakeBlobUrl(delObj);
          }
          qData.attempts = (qData.attempts || []).filter(a => a.id !== delId);
          if (qData.selectedTakeId === delId) {
            qData.selectedTakeId =
              qData.attempts.length > 0 ? qData.attempts[qData.attempts.length - 1].id : null;
          }
          if (qData.submittedTakeId === delId) {
            qData.submittedTakeId = null;
            qData.submittedAt = null;
            qData.submittedAtIso = "";
            qData.aiStatus = "";
            qData.aiReleaseAt = "";
            delete state.reviewsByQuestionId[question.id];
          }
          SA.renderApp();
          await SA.cloudDeleteAttempt(delObj);
        };
      });

      const btnSubmitTake = document.getElementById("btn-submit-selected-take");
      if (btnSubmitTake) {
        btnSubmitTake.onclick = async () => {
          const attempts = qData.attempts || [];
          const chosenId =
            qData.selectedTakeId || (attempts.length > 0 ? attempts[attempts.length - 1].id : null);
          const chosenObj = attempts.find(a => a.id === chosenId);
          if (!chosenObj || state.isSubmitting) return;

          const targetLevelUpper = state.selectedLevel.toUpperCase();
          state.isSubmitting = true;
          state.submitErrorMsg = "";
          SA.renderApp();

          const res = await SA.cloudSubmitAttempt(question.id, chosenObj, {
            targetLevel: targetLevelUpper,
            topicTitle: topic.title,
            promptText: question.prompt
          });
          state.isSubmitting = false;

          if (!res.ok) {
            state.submitErrorMsg = "Không nộp được bài: " + (res.error || "Lỗi máy chủ");
            SA.renderApp();
            return;
          }

          chosenObj.targetLevel = targetLevelUpper;
          qData.selectedTakeId = chosenObj.id;
          qData.submittedTakeId = chosenObj.id;
          qData.submittedAtIso = res.submittedAtIso;
          qData.submittedAt = CLOUD.formatDateTime(res.submittedAtIso);
          qData.targetLevel = targetLevelUpper;
          qData.aiStatus = "pending";
          qData.aiReleaseAt = res.releaseAtIso;
          SA.renderApp();
        };
      }

      const btnPrevQ = document.getElementById("btn-prev-q");
      if (btnPrevQ) {
        btnPrevQ.onclick = () => {
          if (state.currentQuestionIndex > 0) SA.switchQuestion(state.currentQuestionIndex - 1);
        };
      }

      const btnNextQ = document.getElementById("btn-next-q");
      if (btnNextQ) {
        btnNextQ.onclick = () => {
          if (state.currentQuestionIndex < topic.questions.length - 1) {
            SA.switchQuestion(state.currentQuestionIndex + 1);
          } else {
            if (state.isRecording) SA.stopRecording(question.id);
            else if (state.isPreparingMic) SA.forceCleanupActiveRecordingResources();
            const curPart = (topic && topic.part) || "part1";
            state.selectedPart = curPart;
            state.view = "part-topics";
            syncSidebarAccordionForPart(curPart);
            SA.renderApp();
          }
        };
      }

      document.querySelectorAll("audio.student-audio-player").forEach(audioEl => {
        audioEl.addEventListener("error", async () => {
          const audioPath = audioEl.getAttribute("data-audio-path") || "";
          const takeId = audioEl.getAttribute("data-take-id") || "";
          if (!audioPath || audioEl.dataset.urlRefreshed === "1") return;
          audioEl.dataset.urlRefreshed = "1";
          if (typeof CLOUD.invalidateSignedAudioUrl === "function") {
            CLOUD.invalidateSignedAudioUrl(audioPath);
          }
          const urlMap = await CLOUD.getSignedAudioUrls([audioPath]);
          if (urlMap && urlMap[audioPath]) {
            const attObj = (qData.attempts || []).find(a => a.id === takeId);
            if (attObj) {
              attObj.audioDataUrl = urlMap[audioPath];
              attObj._isLocalBlobUrl = false;
            }
            audioEl.src = urlMap[audioPath];
            audioEl.load();
          }
        });
      });

      document.querySelectorAll("[data-jump-q]").forEach(btn => {
        btn.onclick = () => SA.switchQuestion(parseInt(btn.getAttribute("data-jump-q"), 10));
      });

      document.querySelectorAll("[data-level]").forEach(btn => {
        btn.onclick = () => {
          state.selectedLevel = btn.getAttribute("data-level");
          SA.renderApp();
        };
      });

      const btnListenSample = document.getElementById("btn-listen-sample");
      if (btnListenSample) {
        btnListenSample.onclick = () => {
          if (levelData && levelData.modelAnswer) speakEnglishText(levelData.modelAnswer);
        };
      }
    }

    document.querySelectorAll("[data-speak-word]").forEach(el => {
      el.onclick = e => {
        e.stopPropagation();
        speakEnglishText(el.getAttribute("data-speak-word"));
      };
    });

    document.querySelectorAll("[data-toggle-save-vocab]").forEach(btn => {
      btn.onclick = e => {
        e.stopPropagation();
        if (!session.currentAccount) return;
        session.currentAccount.savedVocab = session.currentAccount.savedVocab || [];
        const word = btn.getAttribute("data-toggle-save-vocab");
        const existingIdx = session.currentAccount.savedVocab.findIndex(
          v => v.word.toLowerCase() === word.toLowerCase()
        );
        let nowSaved = false;
        if (existingIdx >= 0) {
          session.currentAccount.savedVocab.splice(existingIdx, 1);
          SA.cloudRemoveVocab(word);
          nowSaved = false;
        } else {
          const newItem = {
            word: word,
            ipa: btn.getAttribute("data-vocab-ipa") || "",
            pos: btn.getAttribute("data-vocab-pos") || "",
            meaning: btn.getAttribute("data-vocab-meaning") || "",
            example: btn.getAttribute("data-vocab-example") || "",
            topic: btn.getAttribute("data-vocab-topic") || ""
          };
          session.currentAccount.savedVocab.unshift(newItem);
          SA.cloudAddVocab(newItem);
          nowSaved = true;
        }
        btn.classList.toggle("saved", nowSaved);
        const spanEl = btn.querySelector("span");
        if (spanEl) {
          spanEl.textContent = nowSaved ? "✓ Đã lưu vào kho" : "+ Lưu vào kho từ";
        }
        document.querySelectorAll(".account-menu-count, .vocab-count-sync").forEach(cnt => {
          cnt.textContent = String(session.currentAccount.savedVocab.length);
        });
      };
    });

    ["vocab-modal-backdrop", "btn-close-vocab-modal"].forEach(id => {
      const el = document.getElementById(id);
      if (el) {
        el.onclick = () => {
          state.vocabModalOpen = false;
          SA.renderApp();
        };
      }
    });

    const bindVocabListActions = () => {
      const wrap = document.getElementById("vocab-modal-list-wrap");
      if (!wrap) return;
      wrap.querySelectorAll("[data-speak-word]").forEach(el => {
        el.onclick = e => {
          e.stopPropagation();
          speakEnglishText(el.getAttribute("data-speak-word"));
        };
      });
      wrap.querySelectorAll("[data-remove-saved-vocab]").forEach(btn => {
        btn.onclick = () => {
          if (!session.currentAccount || !session.currentAccount.savedVocab) return;
          const word = btn.getAttribute("data-remove-saved-vocab");
          session.currentAccount.savedVocab = session.currentAccount.savedVocab.filter(
            v => v.word.toLowerCase() !== word.toLowerCase()
          );
          SA.cloudRemoveVocab(word);
          SA.renderApp();
        };
      });
    };

    const vocabSearchInp = document.getElementById("vocab-search-input");
    if (vocabSearchInp) {
      vocabSearchInp.oninput = e => {
        state.vocabSearchQuery = e.target.value;
        const { allWords, filtered } = getFilteredVocabItems();
        const wrap = document.getElementById("vocab-modal-list-wrap");
        const countEl = document.getElementById("vocab-search-count");
        if (wrap) {
          wrap.innerHTML = renderVocabListInnerHtml(filtered);
          bindVocabListActions();
        }
        if (countEl) {
          countEl.textContent = `Hiển thị ${filtered.length}/${allWords.length} từ`;
        }
      };
    }

    const addCustomVocabForm = document.getElementById("add-custom-vocab-form");
    if (addCustomVocabForm) {
      addCustomVocabForm.onsubmit = e => {
        e.preventDefault();
        if (!session.currentAccount) return;
        const w = (document.getElementById("custom-vocab-word").value || "").trim();
        const ipa = (document.getElementById("custom-vocab-ipa").value || "").trim();
        const pos = (document.getElementById("custom-vocab-pos").value || "").trim();
        const meaning = (document.getElementById("custom-vocab-meaning").value || "").trim();
        const example = (document.getElementById("custom-vocab-example").value || "").trim();
        if (!w || !meaning) return;

        session.currentAccount.savedVocab = session.currentAccount.savedVocab || [];
        const newItem = {
          word: w,
          ipa: ipa || `/${w.toLowerCase()}/`,
          pos: pos || "vocab",
          meaning: meaning,
          example: example,
          topic: "Tự thêm"
        };
        session.currentAccount.savedVocab = session.currentAccount.savedVocab.filter(
          v => v.word.toLowerCase() !== w.toLowerCase()
        );
        session.currentAccount.savedVocab.unshift(newItem);
        SA.cloudAddVocab(newItem);
        SA.renderApp();
      };
    }

    document.querySelectorAll("[data-remove-saved-vocab]").forEach(btn => {
      btn.onclick = () => {
        if (!session.currentAccount || !session.currentAccount.savedVocab) return;
        const word = btn.getAttribute("data-remove-saved-vocab");
        session.currentAccount.savedVocab = session.currentAccount.savedVocab.filter(
          v => v.word.toLowerCase() !== word.toLowerCase()
        );
        SA.cloudRemoveVocab(word);
        SA.renderApp();
      };
    });
  }

  SA.events.bindPracticeAndModalEvents = bindPracticeAndModalEvents;
})();
