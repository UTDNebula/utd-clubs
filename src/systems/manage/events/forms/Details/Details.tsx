'use client';

import { DateTimePicker } from '@mui/x-date-pickers/DateTimePicker';
import { useStore } from '@tanstack/react-form';
import { useMutation } from '@tanstack/react-query';
import { useRouter } from 'next/navigation';
import { useMemo } from 'react';
import Panel, { PanelSkeleton } from '@nebula-library/components/Panel';
import FormImage from '@/lib/components/form/FormImage';
import { setSnackbar, SnackbarPresets } from '@/lib/modules/snackbar';
import { useAppForm } from '@/lib/utils/form';
import { addVersionToImage } from '@/lib/utils/imageCacheBust';
import { useUploadToUploadURL } from '@/lib/utils/uploadImage';
import { type SelectClub } from '@/server/db/models';
import EventCard, { EventCardSkeleton } from '@/systems/events/EventCard';
import { useTRPC } from '@/trpc/react';
import { type RouterOutputs } from '@/trpc/shared';
import { editEventFormSchema } from './schema';

export type DetailsProps = {
  club: SelectClub;
  event: NonNullable<RouterOutputs['event']['byId']>;
};

interface EventDetails {
  clubId: string;
  name: string;
  location: string;
  description: string;
  startTime: Date;
  endTime: Date;
  image: File | null;
}

const Details = ({ club, event }: DetailsProps) => {
  const api = useTRPC();
  const updateMutation = useMutation(
    api.event.manage.update.mutationOptions({
      onSuccess: () => {
        setSnackbar(SnackbarPresets.savedName('event'));
      },
      onError: (error) => {
        setSnackbar(SnackbarPresets.saveFailedWithMessage(error.message));
      },
    }),
  );
  const uploadImage = useUploadToUploadURL();
  const router = useRouter();

  const defaultValues = useMemo(() => {
    const defValues: EventDetails = {
      clubId: event.clubId,
      name: event.name,
      location: event.location,
      description: event.description,
      startTime: event.startTime,
      endTime: event.endTime,
      image: null,
    };

    return defValues;
  }, [event]);

  const form = useAppForm({
    defaultValues,
    onSubmit: async ({ value, formApi }) => {
      // Image
      let imageUrl = event.image;
      const iImageIsDirty = !formApi.getFieldMeta('image')?.isDefaultValue;
      if (iImageIsDirty) {
        if (value.image === null) {
          imageUrl = null;
        } else {
          const url = await uploadImage.mutateAsync({
            file: value.image,
            fileName: `${club.id}-event-${event.id}`,
          });
          imageUrl = url ?? null;
        }
      }

      await updateMutation.mutateAsync({
        id: event.id,
        ...value,
        image: imageUrl,
      });

      // Stay on this page after saving: make the saved values the form's new
      // starting point, and re-fetch server data so the header shows any new name
      formApi.reset(value);
      router.refresh();
    },
    validators: {
      onChange: editEventFormSchema,
    },
  });

  const formValues = useStore(form.store, (state) => state.values);
  const previewUrl = formValues.image
    ? URL.createObjectURL(formValues.image)
    : (event.image ?? null);

  return (
    <div className="flex w-full flex-wrap justify-start gap-10">
      <form
        onSubmit={(e) => {
          e.preventDefault();
          e.stopPropagation();
          form.handleSubmit();
        }}
        className="flex max-w-full grow flex-col gap-4"
      >
        <Panel>
          <div className="flex flex-col gap-4">
            <form.Field name="image">
              {(field) => (
                <FormImage
                  label="Event Image"
                  value={field.state.value}
                  fallbackUrl={
                    event.image
                      ? addVersionToImage(
                          event.image,
                          event.updatedAt.getTime(),
                        )
                      : undefined
                  }
                  onBlur={field.handleBlur}
                  onChange={(e) => {
                    const file = e.target.files?.[0] ?? null;
                    field.handleChange(file);
                  }}
                  helperText={
                    !field.state.meta.isValid
                      ? field.state.meta.errors
                          .map((err) => err?.message)
                          .join('. ') + '.'
                      : undefined
                  }
                />
              )}
            </form.Field>
            <form.AppField name="name">
              {(field) => (
                <field.TextField label="Name" className="w-full" required />
              )}
            </form.AppField>
            <form.AppField name="location">
              {(field) => (
                <field.TextField label="Location" className="w-full" required />
              )}
            </form.AppField>
            <form.AppField name="description">
              {(field) => (
                <field.TextField
                  label="Description"
                  className="w-full"
                  multiline
                  minRows={4}
                  helperText={
                    !field.state.meta.isValid ? (
                      field.state.meta.errors
                        .map((err) => err?.message)
                        .join('. ') + '.'
                    ) : (
                      <span>
                        We support{' '}
                        <a
                          href="https://www.markdownguide.org/basic-syntax/"
                          rel="noreferrer"
                          target="_blank"
                          className="text-royal dark:text-cornflower-300 underline"
                        >
                          Markdown
                        </a>
                        !
                      </span>
                    )
                  }
                />
              )}
            </form.AppField>
            <div className="flex flex-wrap gap-4">
              <form.Field name="startTime">
                {(field) => (
                  <DateTimePicker
                    onChange={(value) => value && field.handleChange(value)}
                    value={field.state.value}
                    label="Start"
                    className="grow"
                    slotProps={{
                      actionBar: {
                        actions: ['accept'],
                      },
                      textField: {
                        size: 'small',
                        error: !field.state.meta.isValid,
                        helperText: !field.state.meta.isValid
                          ? field.state.meta.errors
                              .map((err) => err?.message)
                              .join('. ') + '.'
                          : undefined,
                      },
                    }}
                  />
                )}
              </form.Field>
              <form.Field name="endTime">
                {(field) => (
                  <DateTimePicker
                    onChange={(value) => value && field.handleChange(value)}
                    value={field.state.value}
                    label="End"
                    className="grow"
                    slotProps={{
                      actionBar: {
                        actions: ['accept'],
                      },
                      textField: {
                        size: 'small',
                        error: !field.state.meta.isValid,
                        helperText: !field.state.meta.isValid
                          ? field.state.meta.errors
                              .map((err) => err?.message)
                              .join('. ') + '.'
                          : undefined,
                      },
                    }}
                  />
                )}
              </form.Field>
            </div>
          </div>
          <div className="flex flex-wrap items-center justify-end gap-2">
            <form.AppForm>
              <form.ResetButton />
            </form.AppForm>
            <form.AppForm>
              <form.SubmitButton />
            </form.AppForm>
          </div>
        </Panel>
      </form>
      <div className="flex flex-col gap-4">
        <h2 className="text-lg font-bold">Preview</h2>
        <EventCard
          event={{
            id: '',
            ...formValues,
            image: previewUrl,
            club,
            status: 'approved',
            updatedAt: new Date(),
            createdAt: new Date(),
            pageViews: 0,
            recurrence: '',
            recurenceId: '',
            google: false,
            etag: '',
            calendarId: null,
            searchTsv: null,
          }}
          view="preview"
        />
      </div>
    </div>
  );
};

export default Details;

export const DetailsSkeleton = () => {
  return (
    <div className="flex w-full flex-wrap justify-start gap-10">
      <div className="flex max-w-full grow flex-col gap-4">
        <PanelSkeleton />
      </div>
      <div className="flex flex-col gap-4">
        <h2 className="text-lg font-bold">Preview</h2>
        <EventCardSkeleton />
      </div>
    </div>
  );
};
