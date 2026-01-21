'use client'

import type React from 'react'
import { ErrorBoundary } from 'react-error-boundary'
import { Button } from "@/components/ui/button"
import { TeamMember } from "@/components/TeamMember"
import type { Member as ITeamMember } from "@/types/TeamType"

function ErrorFallback({ error, resetErrorBoundary }: { error: Error; resetErrorBoundary: () => void }) {
    return (
        <div className="text-center text-white py-8">
            <p>Erro ao carregar membros da equipe: {error.message}</p>
            <Button onClick={resetErrorBoundary} className="mt-4">
                Tentar novamente
            </Button>
        </div>
    )
}

export function TeamMemberErrorBoundary({ children }: { children: React.ReactNode }) {
    return (
        <ErrorBoundary FallbackComponent={ErrorFallback}>
            {children}
        </ErrorBoundary>
    )
}

export function TeamMemberClient({ members }: { members: ITeamMember[] }) {
    return <TeamMember members={members} />
}